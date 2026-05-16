"use client";
import styles from "./ModuleTitle.module.css";
import classNames from "classnames";

interface ModuleTitleProps {
  title: string;
  className?: string;
}

export default function ModuleTitle({ title, className }: ModuleTitleProps) {
  return <div className={classNames(styles.title, className)}>{title}</div>;
}
