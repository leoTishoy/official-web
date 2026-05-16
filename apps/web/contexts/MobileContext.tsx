"use client";

import React, { createContext, useContext, ReactNode, useMemo } from "react";
import { useIsMobile as useIsMobileHook } from "@/hooks/useIsMobile";

interface MobileContextType {
  isMobile: boolean;
}

const MobileContext = createContext<MobileContextType | undefined>(undefined);

interface MobileProviderProps {
  children: ReactNode;
  initialIsMobile?: boolean;
}

export function MobileProvider({ children, initialIsMobile = false }: MobileProviderProps) {
  const isMobile = useIsMobileHook(initialIsMobile);
  const value = useMemo(() => ({ isMobile }), [isMobile]);

  return (
    <MobileContext.Provider value={value}>
      {children}
    </MobileContext.Provider>
  );
}

export function useIsMobile(): boolean {
  const context = useContext(MobileContext);
  if (context === undefined) {
    throw new Error("useIsMobile must be used within a MobileProvider");
  }
  return context.isMobile;
}
