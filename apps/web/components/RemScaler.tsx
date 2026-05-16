'use client';

import { useEffect } from 'react';

const DESKTOP_BASE_WIDTH = 1920;
const MOBILE_BASE_WIDTH = 375;
const BASE_FONT_SIZE = 16;
const MOBILE_BREAKPOINT = 768;

// Desktop-only clamp to avoid extreme scaling.
const MIN_FONT_SIZE = 12;
const MAX_FONT_SIZE = 26;

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

interface RemScalerProps {
  initialIsMobile?: boolean;
}

export default function RemScaler({ initialIsMobile = false }: RemScalerProps) {
  useEffect(() => {
    let rafId: number | null = null;

    const apply = () => {
      const width = document.documentElement.clientWidth;
      const isMobile = width <= MOBILE_BREAKPOINT;
      
      let nextFontSize: number;
      
      if (isMobile) {
        // 移动端按照375px基准计算，不做clamp限制
        nextFontSize = (width / MOBILE_BASE_WIDTH) * BASE_FONT_SIZE;
      } else {
        // 桌面端按照1920px基准计算，并限制范围
        nextFontSize = clamp(
          (width / DESKTOP_BASE_WIDTH) * BASE_FONT_SIZE,
          MIN_FONT_SIZE,
          MAX_FONT_SIZE,
        );
      }

      document.documentElement.style.fontSize = `${nextFontSize}px`;
    };

    const onResize = () => {
      if (rafId != null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        apply();
      });
    };

    // 监听窗口大小变化
    window.addEventListener('resize', onResize);

    return () => {
      if (rafId != null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return null;
}
