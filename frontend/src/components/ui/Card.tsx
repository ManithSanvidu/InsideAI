"use client";

import * as React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: "none" | "sm" | "md" | "lg";
  hover?: boolean;
}

const paddingMap: Record<string, string> = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function Card({
  className,
  padding = "md",
  hover = false,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={[
        "rounded-xl border border-border bg-surface shadow-sm",
        hover ? "hover:shadow transition-shadow duration-200" : "",
        paddingMap[padding],
        className,
      ].join(" ").trim()}
      {...props}
    >
      {children}
    </div>
  );
}
