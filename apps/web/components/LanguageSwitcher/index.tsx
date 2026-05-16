"use client";

import React, { useState, useEffect, useRef } from "react";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import classNames from "classnames";
import { locales, localeUi, type AppLocale } from "@/i18n/config";
import styles from "./LanguageSwitcher.module.css";

interface LanguageSwitcherProps {
  isMobile?: boolean;
}

const languages = locales.map((key) => ({
  key,
  label: localeUi[key].label,
  img: localeUi[key].navbarIcon,
}));

export default function LanguageSwitcher({
  isMobile = false,
}: LanguageSwitcherProps) {
  const locale = useLocale() as AppLocale;
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isOpen &&
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleLanguageChange = (newLocale: AppLocale) => {
    if (newLocale === locale) {
      setIsOpen(false);
      return;
    }

    const newPathname = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPathname);
    setIsOpen(false);
  };

  const currentLanguage =
    languages.find((lang) => lang.key === locale) || languages[0];

  return (
    <div
      ref={dropdownRef}
      className={classNames(styles.languageSwitcher, {
        [styles.mobile]: isMobile,
      })}
    >
      <button
        className={styles.languageButton}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Select language"
      >
        <span className={styles.languageLabel}>{currentLanguage.label}</span>
        <svg
          className={classNames(styles.dropdownIcon, { [styles.open]: isOpen })}
          width="12"
          height="8"
          viewBox="0 0 12 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1 1.5L6 6.5L11 1.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen && (
        <div className={styles.dropdown}>
          {languages.map((lang) => (
            <button
              key={lang.key}
              className={classNames(styles.dropdownItem, {
                [styles.active]: lang.key === locale,
              })}
              onClick={() => handleLanguageChange(lang.key)}
            >
              <span className={styles.languageLabel}>{lang.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
