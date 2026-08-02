"use client";

import { Toast } from "@heroui/react";
import { ThemeProvider } from "@/components/theme-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      {children}
      <Toast.Provider className="spenze-toasts" placement="bottom" />
    </ThemeProvider>
  );
}
