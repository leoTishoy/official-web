export async function getAccessToken() {
  const response = await fetch(
    "https://open.larksuite.com/open-apis/auth/v3/tenant_access_token/internal",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        app_id: process.env.LARK_APP_ID,
        app_secret: process.env.LARK_APP_SECRET,
      }),
    }
  );

  if (!response.ok) {
    throw new Error(
      `Failed to get Lark access token: ${response.status} ${response.statusText}`
    );
  }

  const data = await response.json();

  if (data.code !== 0) {
    throw new Error(
      `Lark API error when getting access token: ${data.code} ${data.msg}`
    );
  }

  return data.tenant_access_token;
}

export async function appendRow(payload: Record<string, any>) {
  const accessToken = await getAccessToken();

  const app_token = process.env.LARK_APP_TOKEN!;
  const table_id = process.env.LARK_APP_TABLE_TOKEN!;

  const res = await fetch(
    `https://open.larksuite.com/open-apis/bitable/v1/apps/${encodeURIComponent(
      app_token
    )}/tables/${encodeURIComponent(table_id)}/records`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fields: payload,
      }),
    }
  );

  const data = await res.json();

  if (data.code !== 0) {
    throw new Error(
      `Lark API error when appending row: ${data.code} ${data.msg}`
    );
  }

  return res;
}

export async function seedMessageByWebhook(message: string) {
  const webhookUrl = process.env.LARK_WEBHOOK_URL;

  if (!webhookUrl) {
    throw new Error("Missing env LARK_WEBHOOK_URL");
  }

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      msg_type: "interactive",
      card: {
        header: {
          title: { tag: "plain_text", content: "[KOL] 新的联系请求" },
        },
        elements: [
          {
            tag: "div",
            text: {
              tag: "lark_md",
              content: message,
            },
          },
        ],
      },
    }),
  });

  const data = await res.json();

  console.log(data);
}
