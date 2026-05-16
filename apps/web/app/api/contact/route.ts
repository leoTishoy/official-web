import { appendRow, seedMessageByWebhook } from "@/lib/lark";
import { formatDate } from "@/utils/time";
import { NextResponse } from "next/server";
// 使用 GAS (Google Apps Script) Web App 来替代直接调用 Google API 和 SMTP

export const runtime = "nodejs";

type ContactUsFormValues = {
  company: string;
  position: string;
  name: string;
  phone: string;
  wechat: string;
  budget: string;
  business: string;
  message: string;
};

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isZhLocale(locale: unknown): boolean {
  return typeof locale === "string" && locale.toLowerCase().startsWith("zh");
}

function validatePayload(
  body: any,
): { ok: true; data: ContactUsFormValues } | { ok: false; message: string } {
  const requiredFields: Array<keyof ContactUsFormValues> = [
    "company",
    "position",
    "name",
    "phone",
    "wechat",
    "budget",
    "business",
  ];

  for (const key of requiredFields) {
    if (!isNonEmptyString(body?.[key])) {
      return { ok: false, message: `Invalid field: ${key}` };
    }
  }

  const data: ContactUsFormValues = {
    company: String(body.company),
    position: String(body.position),
    name: String(body.name),
    phone: String(body.phone),
    wechat: String(body.wechat),
    budget: String(body.budget),
    business: String(body.business),
    message: isNonEmptyString(body?.message) ? String(body.message) : "",
  };

  return { ok: true, data };
}

function gentMarkdownMessage(
  data: ContactUsFormValues,
  submittedAt: string,
  isZh: boolean,
) {
  const wechatOrEmailLabel = isZh ? "微信号" : "邮箱";

  return `
- **公司**: ${data.company}
- **职位**: ${data.position}
- **姓名**: ${data.name}
- **手机号**: ${data.phone}
- **${wechatOrEmailLabel}**: ${data.wechat}
- **预算**: ${data.budget}
- **沟通业务**: ${data.business}
- **需求说明**: ${data.message || "无"}

- **提交时间**: ${submittedAt}
`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validated = validatePayload(body);

    if (!validated.ok) {
      return NextResponse.json(
        { ok: false, error: validated.message },
        { status: 400 },
      );
    }

    const submittedAt = formatDate(new Date());
    const isZh = isZhLocale(body?.locale);

    const payload = {
      日期: submittedAt,
      公司: validated.data.company,
      职位: validated.data.position,
      姓名: validated.data.name,
      手机号: validated.data.phone,
      "微信/邮箱": validated.data.wechat,
      预算: validated.data.budget,
      沟通业务: validated.data.business,
      需求说明: validated.data.message || "",
    };
    // 插入lark消息和表格 表头需要完全一致，否则会失败
    const res = await appendRow(payload);

    await seedMessageByWebhook(
      gentMarkdownMessage(validated.data, submittedAt, isZh),
    );

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      throw new Error(
        `GAS request failed: ${res.status} ${res.statusText} ${body}`,
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.log("Error in contact route:", err);
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
