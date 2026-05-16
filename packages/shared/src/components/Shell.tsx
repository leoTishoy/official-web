import type { ReactNode } from "react";

type ShellProps = {
  title?: string;
  children: ReactNode;
};

/** 轻量布局壳，后续可替换为统一设计系统容器 */
export function Shell({ title, children }: ShellProps) {
  return (
    <section data-kolsite-shell={title ?? "default"}>{children}</section>
  );
}
