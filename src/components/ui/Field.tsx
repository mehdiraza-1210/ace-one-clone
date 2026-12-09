import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type FieldSurface = "default" | "dark";

interface FieldControlClassOptions {
  surface?: FieldSurface;
  hasError?: boolean;
  className?: string;
}

export function getFieldControlClasses({
  surface = "default",
  hasError = false,
  className,
}: FieldControlClassOptions): string {
  const surfaceClasses =
    surface === "dark"
      ? "bg-white/[0.08] text-on-dark placeholder:text-white/65 border-white/25 focus:bg-white/[0.14] focus:border-magenta-light focus:ring-4 focus:ring-magenta-light/25"
      : "bg-surface text-fg placeholder:text-fg-muted border-border-control focus:border-accent focus:ring-4 focus:ring-magenta/15";

  const errorClasses = hasError
    ? surface === "dark"
      ? "border-rose-300 focus:border-rose-300 focus:ring-rose-300/25"
      : "border-danger focus:border-danger focus:ring-danger/20"
    : "";

  return cn(
    "min-h-11 w-full rounded-md border px-4 py-3 text-[15px] transition-colors duration-150 focus:outline-none focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none",
    surfaceClasses,
    errorClasses,
    className
  );
}

export interface FieldWrapperProps {
  id: string;
  label?: string;
  error?: string;
  helperText?: string;
  descriptionId?: string;
  required?: boolean;
  surface?: FieldSurface;
  wrapperClassName?: string;
  children: ReactNode;
}

export function FieldWrapper({
  id,
  label,
  error,
  helperText,
  descriptionId,
  required,
  surface = "default",
  wrapperClassName,
  children,
}: FieldWrapperProps) {
  const labelColor = surface === "dark" ? "text-on-dark" : "text-fg";
  const helperColor = surface === "dark" ? "text-on-dark-muted" : "text-fg-muted";
  const errorColor = surface === "dark" ? "text-rose-200" : "text-danger";

  return (
    <div className={cn("flex w-full flex-col gap-1.5", wrapperClassName)}>
      {label ? (
        <label htmlFor={id} className={cn("text-sm font-medium", labelColor)}>
          {label}
          {required ? (
            <span aria-hidden="true" className="ml-1 text-accent">
              *
            </span>
          ) : null}
        </label>
      ) : null}

      {children}

      {error ? (
        <p id={descriptionId} role="alert" className={cn("text-xs font-medium", errorColor)}>
          {error}
        </p>
      ) : helperText ? (
        <p id={descriptionId} className={cn("text-xs", helperColor)}>
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
