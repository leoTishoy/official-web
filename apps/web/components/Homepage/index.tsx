"use client";

import { useLocale, useTranslations } from "next-intl";
import styles from "./Homepage.module.css";
import History from "./History";
import { useIsMobile } from "@/contexts/MobileContext";
import classNames from "classnames";

export default function Homepage() {
  const t = useTranslations("Homepage");

  const locale = useLocale();
  const isMobile = useIsMobile();

  return (
    <section id="Homepage" className={classNames(styles.container, {
      [styles.enContainer]: locale === "en",
    })}>
      <div className={styles.content}>
        {
          isMobile && locale !== 'en' ?
            <div className={styles.title}>
              <div>
                {t("ADTITI")}
              </div>
              <div>
                {t("title")}
              </div>
            </div>
            :
            <div className={styles.title}>
              {t("ADTITI")}{
                locale === "en" ? "-" : "·"
              }{t("title")}
            </div>
        }
        <div className={styles.description}>{t("description")}</div>
      </div>
      <History />
    </section>
  );
}
