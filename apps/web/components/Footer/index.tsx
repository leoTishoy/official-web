"use client";

import { useTranslations } from "next-intl";
import styles from "./Footer.module.css";
import classNames from "classnames";

export default function Footer() {
  const t = useTranslations("Footer");

  const coreBusiness = t.raw("coreBusiness.items") as string[];
  const contactLines = t.raw("contact.lines") as string[];

  return (
    <footer className={styles.container}>
      <div className={styles.content}>
        <div className={styles.brand}>
          <div className={styles.brandTitle}>{t("brand.title")}</div>
          <div className={styles.brandDesc}>{t("brand.description")}</div>
        </div>

        <div className={classNames(styles.section, styles.coreBusiness)}>
          <div className={styles.sectionTitle}>{t("coreBusiness.title")}</div>
          <ul className={styles.list}>
            {coreBusiness.map((item) => (
              <li key={item} className={styles.listItem}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.section}>
          <div className={styles.sectionTitle}>{t("contact.title")}</div>
          <div className={styles.contactLines}>
            {contactLines.map((line) => (
              <div key={line} className={styles.contactLine}>
                {line}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.copyright}>
        {t("copyright.title")}
        <div className={styles.icp}>{t("copyright.description")}</div>
      </div>
    </footer>
  );
}
