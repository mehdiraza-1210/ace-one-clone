import { useId, type ReactNode, type Ref, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";
import { FieldWrapper, getFieldControlClasses, type FieldSurface } from "./Field";

export interface SelectOption {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helperText?: string;
  error?: string;
  placeholder?: string;
  options?: readonly SelectOption[];
  surface?: FieldSurface;
  wrapperClassName?: string;
  children?: ReactNode;
  ref?: Ref<HTMLSelectElement>;
}

/**
 * Accessible native select primitive with custom chevron indicator.
 */
export function Select({
  id,
  label,
  helperText,
  error,
  placeholder,
  options,
  surface = "default",
  wrapperClassName,
  className,
  required,
  children,
  ref,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const hasDescription = Boolean(error || helperText);
  const descriptionId = hasDescription ? `${selectId}-description` : undefined;

  const optionClasses =
    surface === "dark"
      ? "[&>option]:bg-navy [&>option]:text-white"
      : "[&>option]:bg-surface [&>option]:text-fg";
  const chevronColor = surface === "dark" ? "text-on-dark-muted" : "text-fg-muted";

  return (
    <FieldWrapper
      id={selectId}
      label={label}
      error={error}
      helperText={helperText}
      descriptionId={descriptionId}
      required={required}
      surface={surface}
      wrapperClassName={wrapperClassName}
    >
      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          required={required}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={descriptionId}
          className={cn(
            getFieldControlClasses({
              surface,
              hasError: Boolean(error),
              className: cn("appearance-none pr-11", optionClasses, className),
            })
          )}
          {...props}
        >
          {placeholder ? (
            <option value="" disabled>
              {placeholder}
            </option>
          ) : null}
          {options
            ? options.map((option) => (
                <option key={option.value} value={option.value} disabled={option.disabled}>
                  {option.label}
                </option>
              ))
            : children}
        </select>
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2",
            chevronColor
          )}
        />
      </div>
    </FieldWrapper>
  );
}
