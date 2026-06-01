import type { ReactNode } from "react";
import type { IconName } from "@/src/entities/portfolio/model/types";
import { cn } from "@/src/shared/lib/cn";

type IconProps = {
  className?: string;
};

type GlyphIconProps = IconProps & {
  name: IconName;
};

function IconBase({
  className,
  children,
  viewBox = "0 0 24 24",
}: IconProps & {
  children: ReactNode;
  viewBox?: string;
}) {
  return (
    <svg
      className={cn("ui-icon", className)}
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function GlyphIcon({ name, className }: GlyphIconProps) {
  switch (name) {
    case "academy":
      return (
        <IconBase className={className}>
          <path d="M3 9 12 4l9 5-9 5-9-5Z" />
          <path d="M6 11v6M10 13v4M14 13v4M18 11v6M4 19h16" />
        </IconBase>
      );
    case "book":
      return (
        <IconBase className={className}>
          <path d="M4.5 6.5A3.5 3.5 0 0 1 8 3h2v15H8a3.5 3.5 0 0 0-3.5 3V6.5Z" />
          <path d="M19.5 6.5A3.5 3.5 0 0 0 16 3h-2v15h2a3.5 3.5 0 0 1 3.5 3V6.5Z" />
        </IconBase>
      );
    case "calendar":
      return (
        <IconBase className={className}>
          <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
          <path d="M7.5 3.5v3M16.5 3.5v3M3.5 9.5h17" />
        </IconBase>
      );
    case "building":
      return (
        <IconBase className={className}>
          <path d="M5 20V9.5L12 4l7 5.5V20" />
          <path d="M8.5 20v-4.5h7V20M9 12h.01M12 12h.01M15 12h.01" />
        </IconBase>
      );
    case "checkbook":
      return (
        <IconBase className={className}>
          <rect x="3.5" y="4.5" width="17" height="15" rx="3" />
          <path d="m8 12.5 2.2 2.2 5-5" />
        </IconBase>
      );
    case "cap":
      return (
        <IconBase className={className}>
          <path d="M2.5 9 12 4l9.5 5L12 14 2.5 9Z" />
          <path d="M5.5 10.5v4.5c0 1.9 3 3.5 6.5 3.5s6.5-1.6 6.5-3.5v-4.5" />
          <path d="M21.5 10.5v5" />
        </IconBase>
      );
    case "person":
      return (
        <IconBase className={className}>
          <circle cx="12" cy="8" r="3.2" />
          <path d="M5 20c.3-3.3 2.9-5.4 7-5.4S18.7 16.7 19 20" />
        </IconBase>
      );
    case "status":
      return (
        <IconBase className={className}>
          <path d="m12 3.5 2.7 5.4 5.9.8-4.2 4.1 1 5.8-5.4-2.8-5.4 2.8 1-5.8-4.2-4.1 5.9-.8L12 3.5Z" />
        </IconBase>
      );
    case "trophy":
      return (
        <IconBase className={className}>
          <path d="M8 4.5h8v2.8a4 4 0 0 1-8 0V4.5Z" />
          <path d="M16 6h2a2.5 2.5 0 0 1 0 5h-2M8 6H6a2.5 2.5 0 1 0 0 5h2" />
          <path d="M12 11.3V15M9 19h6M10.5 15h3" />
        </IconBase>
      );
    case "medal":
      return (
        <IconBase className={className}>
          <path d="m8.5 3.5 1.8 3.7L12 5l1.7 2.2 1.8-3.7" />
          <circle cx="12" cy="13.5" r="5.2" />
          <circle cx="12" cy="13.5" r="2.5" />
        </IconBase>
      );
    case "code":
      return (
        <IconBase className={className}>
          <path d="m8.4 8.2-3.8 3.8 3.8 3.8M15.6 8.2l3.8 3.8-3.8 3.8M13.5 6l-3 12" />
        </IconBase>
      );
    case "file":
      return (
        <IconBase className={className}>
          <path d="M6 3.5h8l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 20V5A1.5 1.5 0 0 1 6.5 3.5Z" />
          <path d="M14 3.5V8h4" />
        </IconBase>
      );
    case "folder":
      return (
        <IconBase className={className}>
          <path d="M3.5 7.5h6l2 2h9V18a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V7.5Z" />
        </IconBase>
      );
    case "spark":
      return (
        <IconBase className={className}>
          <path d="m12 3 1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Z" />
        </IconBase>
      );
    default:
      return null;
  }
}

export function UserCircleIcon({ className }: IconProps) {
  return (
    <svg
      className={cn("ui-icon", className)}
      viewBox="0 0 30 30"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="15" cy="15" r="14" stroke="currentColor" />
      <circle cx="15" cy="10.5" r="3.2" fill="currentColor" />
      <path d="M7.8 21.5c.5-3.6 3.2-5.8 7.2-5.8s6.7 2.2 7.2 5.8" fill="currentColor" />
    </svg>
  );
}

export function ChevronRightIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="m9 5 6 7-6 7" />
    </IconBase>
  );
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <IconBase className={className}>
      <path d="m6 9 6 6 6-6" />
    </IconBase>
  );
}

export function FileBadgeIcon({ className }: IconProps) {
  return (
    <svg
      className={cn("ui-icon", className)}
      viewBox="0 0 30 30"
      fill="none"
      aria-hidden="true"
    >
      <rect x="5" y="4.5" width="20" height="22" rx="4" fill="#ff2f9f" />
      <path d="M12 11h6M12 15h6M12 19h6" stroke="#fff" strokeLinecap="round" />
      <text x="15" y="26" textAnchor="middle" fontSize="6" fill="#fff" fontWeight="700">
        JPG
      </text>
    </svg>
  );
}

export function StarDoodle({ className }: IconProps) {
  return (
    <svg
      className={cn("doodle-svg", className)}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path d="m24 4 4.5 15.5L44 24l-15.5 4.5L24 44l-4.5-15.5L4 24l15.5-4.5L24 4Z" />
      <path d="M8 8 13 13M35 35l5 5M8 40l5-5M35 13l5-5" />
    </svg>
  );
}

export function DotsDoodle({ className }: IconProps) {
  return (
    <svg
      className={cn("doodle-svg", className)}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="10" cy="10" r="4.5" />
      <circle cx="40" cy="10" r="4.5" />
      <circle cx="70" cy="10" r="4.5" />
      <circle cx="10" cy="40" r="4.5" />
      <circle cx="40" cy="40" r="4.5" />
      <circle cx="70" cy="40" r="4.5" />
      <circle cx="10" cy="70" r="4.5" />
      <circle cx="40" cy="70" r="4.5" />
      <circle cx="70" cy="70" r="4.5" />
    </svg>
  );
}

export function ArcDoodle({ className }: IconProps) {
  return (
    <svg
      className={cn("doodle-svg", className)}
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
    >
      <path d="M8 61c5-16 18-24 37-24" />
      <path d="M20 74c4-12 13-18 26-18" />
    </svg>
  );
}

export function WaveDoodle({ className }: IconProps) {
  return (
    <svg
      className={cn("doodle-svg", className)}
      viewBox="0 0 120 44"
      fill="none"
      aria-hidden="true"
    >
      <path d="M2 28c18-27 33-27 51 0s33 27 65 0" />
    </svg>
  );
}

export function ZigzagDoodle({ className }: IconProps) {
  return (
    <svg
      className={cn("doodle-svg", className)}
      viewBox="0 0 120 54"
      fill="none"
      aria-hidden="true"
    >
      <path d="m2 44 25-30 24 16 27-26 18 12 22-13" />
    </svg>
  );
}
