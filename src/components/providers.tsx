"use client";

import { Toast } from "@heroui/react";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Toast.Provider className="spenze-toasts" placement="bottom" />
    </>
  );
}
