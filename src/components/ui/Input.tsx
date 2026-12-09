import { useId, type InputHTMLAttributes, type Ref } from "react";
import { FieldWrapper, getFieldControlClasses, type FieldSurface } from "./Field";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  surface?: FieldSurface;
  wrapperClassName?: string;
  ref?: Ref<HTMLInputElement>;
}

/**
 * Accessible form input primitive compatible with React Hook Form and dark/light surfaces.
 */
export function Input({
  id,
  label,
  helperText,
  error,
  surface = "default",
  wrapperClassName,
  className,
  required,
  ref,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hasDescription = Boolean(error || helperText);
  const descriptionId = hasDescription ? `${inputId}-description` : undefined;

  return (
    <FieldWrapper
      id={inputId}
      label={label}
      error={error}
      helperText={helperText}
      descriptionId={descriptionId}
      required={required}
      surface={surface}
      wrapperClassName={wrapperClassName}
    >
      <input
        ref={ref}
        id={inputId}
        required={required}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={descriptionId}
        className={getFieldControlClasses({
          surface,
          hasError: Boolean(error),
          className,
        })}
        {...props}
      />
    </FieldWrapper>
  );
}
