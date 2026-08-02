"use client";

import { Button } from "@heroui/react";
import { MoonIcon, SunIcon } from "@/components/icons";
import { useTheme } from "@/components/theme-provider";

export function ThemeToggle() {
  const { resolved, toggleResolved } = useTheme();
  const next = resolved === "dark" ? "light" : "dark";

  return (
    <Button
      aria-label={`Switch to ${next} theme`}
      className="theme-toggle"
      isIconOnly
      size="sm"
      variant="secondary"
      onPress={toggleResolved}
    >
      {resolved === "dark" ? <SunIcon size={18} /> : <MoonIcon size={18} />}
    </Button>
  );
}
