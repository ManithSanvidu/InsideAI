"use client";

import * as React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  label?: React.ReactNode;
  helper?: React.ReactNode;
  multiline?: boolean;
  rows?: number;
}

export function Input({
  className,
  error = false,
  label,
  helper,
  id,
  multiline = false,
  rows,
  ...props
}: InputProps) {
  const inputId = id || React.useId();
  const inputClasses = [
    "rounded-md border px-3 py-2 text-sm text-text transition-colors",
    "placeholder:text-text-muted",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent",
    error
      ? "border-danger focus-visible:ring-danger focus-visible:border-danger"
      : "border-border",
    multiline
      ? "min-h-[100px] resize-y py-2.5"
      : "flex h-10",
    className,
  ].join(" ").trim();

  return (
    <div className="space-y-1 w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="text-xs font-medium text-text-secondary"
        >
          {label}
        </label>
      )}
      {multiline ? (
        <textarea
          id={inputId}
          rows={rows}
          className={inputClasses}
          {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={inputId}
          className={inputClasses}
          {...props}
        />
      )}
      {error && helper && (
        <p className="text-xs text-danger">{helper}</p>
      )}
    </div>
  );
}
