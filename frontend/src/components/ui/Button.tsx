"use client";

import * as React from "react";
import { Loader } from "./Loader";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  asChild?: boolean;
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-md font-medium text-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<string, string> = {
  primary:
    "bg-accent text-white shadow hover:bg-accent-hover active:scale-[0.98] focus-visible:ring-accent focus-visible:ring-offset-surface",
  secondary:
    "bg-surface text-text border border-border hover:bg-accent-muted hover:text-accent focus-visible:ring-accent focus-visible:ring-offset-surface",
  ghost:
    "bg-transparent text-text hover:bg-border focus-visible:ring-accent focus-visible:ring-offset-surface",
  danger:
    "bg-danger text-white hover:bg-red-600 active:scale-[0.98] focus-visible:ring-danger focus-visible:ring-offset-surface",
};

const sizes: Record<string, string> = {
  sm: "px-3 py-1.5",
  md: "px-4 py-2",
  lg: "px-6 py-3 text-base",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  fullWidth,
  asChild = false,
  children,
  ...props
}: ButtonProps) {
  const classes = [
    base,
    variants[variant],
    sizes[size],
    fullWidth ? "w-full" : "",
    className,
  ].join(" ").trim();

  if (asChild) {
    return React.Children.only(children)!;
  }

  return (
    <button
      type="button"
      disabled={disabled || loading}
      className={classes}
      {...props}
    >
      {loading ? (
        <>
          <Loader size={14} className="mr-1" />
          {children}
        </>
      ) : (
        children
      )}
    </button>
  );
}
