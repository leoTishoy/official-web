"use client";

import React, { useState, useEffect, useRef } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import styles from "./Navbar.module.css";
import classNames from "classnames";
import { useIsMobile } from "@/contexts/MobileContext";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isMobile = useIsMobile();

  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  // 点击外部区域关闭菜单
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMenuOpen &&
        mobileMenuRef.current &&
        hamburgerRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        !hamburgerRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  const navItems = [
    { key: "Homepage", href: "#Homepage" },
    { key: "Contact_Us", href: "#ContactUs" },
  ];

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);

    if (element) {
      const navbarHeight =
        document.querySelector(`.${styles.navbar}`)?.clientHeight || 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }

    // 关闭移动端菜单
    setIsMenuOpen(false);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <div className={styles.navContent}>
          {/* Logo */}
          <div className={styles.logo}>
            <Image
              src="/assets/LOGO.png"
              alt="logo"
              fill
              style={{ objectFit: "contain" }}
            />
          </div>

          {/* 桌面端菜单 */}
          {!isMobile && (
            <div className={styles.menuContent}>
              <div className={styles.menuLists}>
                {navItems.map((item) => (
                  <a
                    key={item.key}
                    href={item.href}
                    onClick={(e) => handleClick(e, item.href)}
                    className={classNames(styles.menuItem, {
                      [styles.active]: pathname === item.href,
                    })}
                  >
                    {t(item.key)}
                  </a>
                ))}
              </div>
              <LanguageSwitcher />
            </div>
          )}

          {/* 移动端菜单按钮 */}
          {isMobile && (
            <div className={styles.mobileMenuAction}>
              <LanguageSwitcher isMobile />
              <button
                ref={hamburgerRef}
                className={styles.hamburger}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
              >
                <Image src="/assets/navbar/button_menu.png" alt="Menu" fill />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 移动端菜单面板 */}
      {isMobile && (
        <div
          ref={mobileMenuRef}
          className={classNames(styles.mobileMenu, {
            [styles.open]: isMenuOpen,
          })}
        >
          <div className={styles.mobileMenuContent}>
            {navItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                className={styles.mobileMenuItem}
              >
                {t(item.key)}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
