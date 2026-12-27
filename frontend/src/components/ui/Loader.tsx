"use client";

import * as React from "react";

export interface LoaderProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  thickness?: number;
  color?: string;
}

export function Loader({
  size = 24,
  thickness = 3,
  color = "currentColor",
  className,
  ...props
}: LoaderProps) {
  return (
    <svg
      className={["animate-spin", className].join(" ").trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r="9.5"
        stroke={color}
        strokeWidth={thickness}
        strokeLinecap="round"
        strokeDasharray="55 20"
        strokeDashoffset="10"
      />
    </svg>
  );
}
