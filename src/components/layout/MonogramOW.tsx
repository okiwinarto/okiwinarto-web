import React from "react";

export function MonogramOW({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1.5"
        y="1.5"
        width="37"
        height="37"
        rx="6"
        className="fill-surface stroke-hairline"
        strokeWidth="1.5"
      />
      <circle
        cx="13.5"
        cy="20"
        r="5.5"
        className="stroke-ink"
        strokeWidth="2.4"
      />
      <path
        d="M21.5 14.5L24 25.5L27.5 17.5L31 25.5L33.5 14.5"
        className="stroke-cobalt"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
