/** 全站统一支持的语言（各 app 的 routing / locales 文件应与此保持一致） */
export const locales = ["en", "zh", "es"] as const;

export type AppLocale = (typeof locales)[number];

export const defaultLocale: AppLocale = "en";

export const localeUi: Record<
  AppLocale,
  { label: string; navbarIcon?: string }
> = {
  en: { label: "English", navbarIcon: "/assets/navbar/en.png" },
  es: { label: "Español", navbarIcon: "/assets/navbar/es.png" },
  zh: { label: "中文", navbarIcon: "/assets/navbar/cn.png" },
};

export function isAppLocale(value: string): value is AppLocale {
  return (locales as readonly string[]).includes(value);
}

export function getLocaleMatcherSegment(): string {
  return locales.join("|");
}
