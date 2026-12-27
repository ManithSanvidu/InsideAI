"use client";

import * as React from "react";

export interface PanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  padding?: "none" | "sm" | "md" | "lg";
}

export function Panel({
  className,
  title,
  padding = "md",
  children,
  ...props
}: PanelProps) {
  return (
    <div
      className={[
        "rounded-xl border border-border bg-surface/90 backdrop-blur shadow-sm",
        "px-4 py-4",
        padding !== "none" ? `pb-${{ sm: 4, md: 6, lg: 8 }[padding] ?? 6}` : "",
        className,
      ].join(" ").trim()}
      {...props}
    >
      {title && (
        <div className="mb-4 flex items-center gap-2">
          <h3 className="text-base font-semibold text-text">{title}</h3>
        </div>
      )}
      <div className="pt-1">{children}</div>
    </div>
  );
}
