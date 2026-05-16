import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { headers } from "next/headers";
import type { Metadata } from "next";
import { isAppLocale } from "@/i18n/config";
import RemScaler from "@/components/RemScaler";
import ToastProvider from "@/components/ToastProvider";
import { MobileProvider } from "@/contexts/MobileContext";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Homepage" });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function LocaleLayout({
  children,
  params: { locale },
}: {
  children: ReactNode;
  params: { locale: string };
}) {
  // Ensure that the incoming `locale` is valid
  if (!isAppLocale(locale)) {
    notFound();
  }

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();
  const headersList = headers();
  const isMobile = headersList.get('x-is-mobile') === '1';

  return (
    <>
      <RemScaler initialIsMobile={isMobile} />
      <ToastProvider />
      <MobileProvider initialIsMobile={isMobile}>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </MobileProvider>
    </>
  );
}
