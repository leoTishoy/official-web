"use client";

import { useSyncExternalStore } from "react";

/**
 * 检测是否为移动端设备
 * @param initialIsMobile 服务端传入的初始值（仅用于SSR兼容）
 * @param breakpoint 断点宽度，默认768px
 * @returns 是否为移动端
 */
export function useIsMobile(
  initialIsMobile: boolean = false,
  breakpoint: number = 768
): boolean {
  const subscribe = (callback: () => void) => {
    window.addEventListener("resize", callback);
    return () => window.removeEventListener("resize", callback);
  };

  const getSnapshot = () => {
    return window.innerWidth <= breakpoint;
  };

  const getServerSnapshot = () => {
    return initialIsMobile;
  };

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
