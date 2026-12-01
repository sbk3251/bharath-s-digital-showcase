import { useId } from "react";
import { cn } from "@/lib/utils";

/**
 * Custom neural geometric monogram for BK (Bharath Kumar S).
 */
export function BrandMark({ className }: { className?: string }) {
  const gradId = useId();

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("h-8 w-8", className)}
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--primary)" />
          <stop offset="55%" stopColor="var(--indigo)" />
          <stop offset="100%" stopColor="var(--violet)" />
        </linearGradient>
      </defs>

      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="10"
        className="fill-surface-2 stroke-border"
        strokeWidth="1.2"
      />

      {/* Neural network spine & BK monogram strokes */}
      <path
        d="M11 11V29M11 11H17.5C19.7 11 21 12.2 21 14.3C21 16.2 19.7 17.5 17.5 17.5H11M11 19.5H18C20.4 19.5 21.8 21 21.8 23.4C21.8 26 20.2 29 17.5 29H11"
        stroke={`url(#${gradId})`}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25.5 11V29M31.5 11L25.5 19.5L31.5 29"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Corner synaptic nodes */}
      <circle cx="11" cy="11" r="1.7" fill="var(--primary)" />
      <circle cx="31.5" cy="11" r="1.7" fill="var(--violet)" />
      <circle cx="25.5" cy="19.5" r="1.7" fill="var(--primary)" />
      <circle cx="31.5" cy="29" r="1.7" fill="var(--indigo)" />
    </svg>
  );
}
