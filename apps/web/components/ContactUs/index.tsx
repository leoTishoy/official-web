"use client";

import { toast } from "react-toastify";
import { useTranslations } from "next-intl";
import ModuleTitle from "../ModuleTitle";
import styles from "./ContactUs.module.css";
import { useLocale } from "next-intl";
import { useForm } from "react-hook-form";
import { InputField, RadioGroupField, TextareaField } from "../FormFields";
import classNames from "classnames";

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

export default function ContactUs() {
  const t = useTranslations("ContactUs");
  const locale = useLocale();
  const isZh = locale.startsWith("zh");

  const requiredMessage = (label: string) =>
    isZh ? `${label}为必填项` : `${label} is required`;

  const invalidPhoneMessage = isZh
    ? "请输入正确的手机号"
    : "Please enter a valid phone number";
  const invalidWechatMessage = isZh
    ? "请输入正确的微信号"
    : "Please enter a valid Email address";
  const invalidBudgetMessage = isZh
    ? "请输入正确的预算（数字）"
    : "Please enter a valid budget (number)";
  const chooseBusinessMessage = isZh
    ? "请选择沟通业务"
    : "Please choose a business";

  const businessLabels = t.raw("business") as Record<string, string>;

  const businessOptions = [
    { value: "KOL", label: businessLabels["KOL"] },
    { value: "Media Buying", label: businessLabels["Media Buying"] },
    { value: "SEO", label: businessLabels["SEO"] },
    { value: "Local Service", label: businessLabels["Local Service"] },
  ];

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<ContactUsFormValues>({
    mode: "onBlur",
    defaultValues: {
      company: "",
      position: "",
      name: "",
      phone: "",
      wechat: "",
      budget: "",
      business: "SEO",
      message: "",
    },
  });

  const onSubmit = async (values: ContactUsFormValues) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...values,
          locale,
        }),
      });

      const data = (await res.json().catch(() => null)) as
        | { ok: true }
        | { ok: false; error?: string }
        | null;

      if (!res.ok || !data || ("ok" in data && data.ok === false)) {
        const errText =
          (data && "error" in data && data.error) ||
          (isZh
            ? "提交失败，请稍后重试"
            : "Submission failed, please try again");
        toast.error(errText);
        return;
      }

      toast.success(
        isZh
          ? "提交成功，我们会尽快联系你"
          : "Submitted successfully. We'll contact you soon.",
      );
      reset();
    } catch {
      toast.error(
        isZh ? "网络异常，请稍后重试" : "Network error, please try again",
      );
    }
  };

  return (
    <section className={styles.container}>
      <div id="ContactUs" className={styles.content}>
        <ModuleTitle title={t("title")} className={styles.title} />

        <div
          className={classNames(styles.card, {
            [styles.cardEn]: !isZh,
          })}
        >
          <div className={styles.description}>{t("description")}</div>

          <form
            className={styles.form}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
          >
            <div className={styles.grid}>
              <InputField<ContactUsFormValues>
                control={control}
                name="company"
                label={t("forms.company")}
                requiredMark
                align={isZh ? "left" : "right"}
                rules={{
                  required: requiredMessage(t("forms.company")),
                  validate: (v) =>
                    v?.trim() ? true : requiredMessage(t("forms.company")),
                }}
              />

              <InputField<ContactUsFormValues>
                control={control}
                name="position"
                label={t("forms.position")}
                requiredMark
                align={isZh ? "left" : "right"}
                rules={{
                  required: requiredMessage(t("forms.position")),
                  validate: (v) =>
                    v?.trim() ? true : requiredMessage(t("forms.position")),
                }}
              />

              <InputField<ContactUsFormValues>
                control={control}
                name="name"
                label={t("forms.name")}
                requiredMark
                align={isZh ? "left" : "right"}
                rules={{
                  required: requiredMessage(t("forms.name")),
                  validate: (v) =>
                    v?.trim() ? true : requiredMessage(t("forms.name")),
                }}
              />

              <InputField<ContactUsFormValues>
                control={control}
                name="phone"
                label={t("forms.phone")}
                requiredMark
                type="tel"
                align={isZh ? "left" : "right"}
                rules={{
                  required: requiredMessage(t("forms.phone")),
                  pattern: {
                    value: /^\+?\d{7,15}$/,
                    message: invalidPhoneMessage,
                  },
                }}
              />

              <InputField<ContactUsFormValues>
                control={control}
                name="wechat"
                label={t("forms.wechat")}
                requiredMark
                align={isZh ? "left" : "right"}
                rules={{
                  required: requiredMessage(t("forms.wechat")),
                  pattern: {
                    value: isZh
                      ? /^[a-zA-Z][-_a-zA-Z0-9]{5,19}$/
                      : /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: invalidWechatMessage,
                  },
                }}
              />

              <InputField<ContactUsFormValues>
                control={control}
                name="budget"
                label={t("forms.budget")}
                requiredMark
                align={isZh ? "left" : "right"}
                rules={{
                  required: requiredMessage(t("forms.budget")),
                  pattern: {
                    value: /^\d+(?:\.\d+)?$/,
                    message: invalidBudgetMessage,
                  },
                }}
              />
            </div>

            <div className={styles.radioRow}>
              <RadioGroupField<ContactUsFormValues>
                control={control}
                name="business"
                label={t("forms.business")}
                requiredMark
                options={businessOptions}
                rules={{ required: chooseBusinessMessage }}
              />
            </div>

            <div className={styles.messageRow}>
              <TextareaField<ContactUsFormValues>
                control={control}
                name="message"
                label={t("forms.message")}
                rules={{
                  maxLength: {
                    value: 500,
                    message: isZh ? "最多输入 500 字" : "Up to 500 characters",
                  },
                }}
              />
            </div>

            <div className={styles.submitRow}>
              <button
                className={styles.submitButton}
                type="submit"
                disabled={isSubmitting}
              >
                {t("forms.submit")}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
