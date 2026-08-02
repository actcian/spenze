import type { ReactElement, SVGProps } from "react";
import type { CategoryIconName } from "@/lib/categories";

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
  title?: string;
};

/** Single stroke family: 24 grid, 1.75 weight, round caps — Impeccable craft floor. */
function BaseIcon({
  size = 20,
  title,
  children,
  className,
  ...props
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

export function BrandMark({ size = 22, className }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={`brand-mark ${className ?? ""}`.trim()}
      aria-hidden="true"
    >
      <circle
        className="brand-mark-ring"
        cx="12"
        cy="12"
        r="8.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        className="brand-mark-stroke"
        d="M7.75 13.25c2.1 2.55 5.1 3.35 8.75.15"
        fill="none"
        stroke="var(--orange, #e99054)"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TodayIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3.75" y="5" width="16.5" height="15" rx="2.25" />
      <path d="M8 3.5v3.25M16 3.5v3.25M3.75 10h16.5" />
      <path d="M9.25 14h2.25v3.25" />
    </BaseIcon>
  );
}

export function HistoryIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="8.25" />
      <path d="M12 7.5V12l3.25 1.9" />
    </BaseIcon>
  );
}

export function InsightsIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M5 18.5V11.25M10 18.5V6.5M15 18.5v-4.5M19.5 18.5H4" />
    </BaseIcon>
  );
}

export function CategoriesIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3.75" y="3.75" width="7" height="7" rx="1.5" />
      <rect x="13.25" y="3.75" width="7" height="7" rx="1.5" />
      <rect x="3.75" y="13.25" width="7" height="7" rx="1.5" />
      <path d="M13.25 16.75h7" />
    </BaseIcon>
  );
}

export function SettingsIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="2.75" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.32 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </BaseIcon>
  );
}

export function FoodIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M7 4.5v5.25c0 1.4.9 2.5 2.25 2.5S11.5 11.15 11.5 9.75V4.5" />
      <path d="M9.25 4.5v5.25" />
      <path d="M9.25 12.25V19.5" />
      <path d="M15.75 4.5v7.25c0 1.5.75 2.25 2 2.25" />
      <path d="M16.75 4.5V19.5" />
    </BaseIcon>
  );
}

export function TransportIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M5.5 14.5V10c0-2.4 2.2-4.5 6.5-4.5s6.5 2.1 6.5 4.5v4.5" />
      <path d="M4.5 14.5h15v2.25a1.5 1.5 0 0 1-1.5 1.5h-12a1.5 1.5 0 0 1-1.5-1.5z" />
      <circle cx="8" cy="16.5" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="16" cy="16.5" r="0.9" fill="currentColor" stroke="none" />
      <path d="M8.5 9.5h7" />
    </BaseIcon>
  );
}

export function ShoppingIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6.75 8.5h10.5l-.7 9a1.75 1.75 0 0 1-1.75 1.6H9.2a1.75 1.75 0 0 1-1.75-1.6z" />
      <path d="M9.25 8.5V7a2.75 2.75 0 0 1 5.5 0v1.5" />
    </BaseIcon>
  );
}

export function BillsIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M7.25 4.5h9.5A1.5 1.5 0 0 1 18.25 6v13.25l-2-1.15-2.25 1.3-2.25-1.3-2.25 1.3-2-1.3V6a1.5 1.5 0 0 1 1.5-1.5z" />
      <path d="M9.25 9h5.5M9.25 12.25h5.5M9.25 15.5h3.25" />
    </BaseIcon>
  );
}

export function HealthIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 20s-6.25-4-6.25-9A3.75 3.75 0 0 1 12 8.4a3.75 3.75 0 0 1 6.25 2.6C18.25 16 12 20 12 20z" />
      <path d="M12 11v3.5M10.25 12.75h3.5" />
    </BaseIcon>
  );
}

export function OtherIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="8.25" />
      <circle cx="8.75" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="15.25" cy="12" r="1" fill="currentColor" stroke="none" />
    </BaseIcon>
  );
}

export function SunIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="3.75" />
      <path d="M12 3.5v2.25M12 18.25V20.5M3.5 12h2.25M18.25 12H20.5M6.05 6.05l1.6 1.6M16.35 16.35l1.6 1.6M17.95 6.05l-1.6 1.6M7.65 16.35l-1.6 1.6" />
    </BaseIcon>
  );
}

export function MoonIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M18.5 13.35A6.75 6.75 0 0 1 10.65 5.5 6.9 6.9 0 1 0 18.5 13.35z" />
    </BaseIcon>
  );
}

export const categoryIcons: Record<CategoryIconName, (props: IconProps) => ReactElement> = {
  food: FoodIcon,
  transport: TransportIcon,
  shopping: ShoppingIcon,
  bills: BillsIcon,
  health: HealthIcon,
  other: OtherIcon,
};

export function CategoryGlyph({
  name,
  size = 20,
  className,
}: {
  name: CategoryIconName | string;
  size?: number;
  className?: string;
}) {
  const Icon = categoryIcons[name as CategoryIconName] ?? OtherIcon;
  return <Icon size={size} className={className} />;
}
