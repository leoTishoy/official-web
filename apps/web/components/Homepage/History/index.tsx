import { useLocale, useTranslations } from "next-intl";
import styles from "./History.module.css";
import ModuleTitle from "@/components/ModuleTitle";
import classNames from "classnames";

interface HistoryItem {
  time: string;
  event: string;
  description: string;
  scale: string;
}

export default function History() {
  const t = useTranslations("History");
  const list = (t.raw("list") || []) as HistoryItem[];

  const locale = useLocale();

  return (
    <div className={styles.container}>
      <div className={styles.bg}></div>
      <ModuleTitle title={t("title")} />
      <div className={styles.list}>
        {list.map((item, index) => (
          <div
            key={`${item.time}-${index}`}
            className={classNames(styles.item, {
              [styles.highItem]: locale === "en",
            })}
          >
            <div className={styles.bg}></div>
            <div className={styles.time}>{item.time}</div>
            <div className={styles.content}>
              <h3 className={styles.event}>{item.event}</h3>
              <span className={styles.scale}>{item.scale}</span>
              <p className={styles.description}>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
