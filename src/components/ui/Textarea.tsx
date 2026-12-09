import { useId, type Ref, type TextareaHTMLAttributes } from "react";
import { FieldWrapper, getFieldControlClasses, type FieldSurface } from "./Field";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  surface?: FieldSurface;
  wrapperClassName?: string;
  ref?: Ref<HTMLTextAreaElement>;
}

/**
 * Accessible multiline textarea primitive compatible with React Hook Form.
 */
export function Textarea({
  id,
  label,
  helperText,
  error,
  surface = "default",
  wrapperClassName,
  className,
  rows = 4,
  required,
  ref,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const hasDescription = Boolean(error || helperText);
  const descriptionId = hasDescription ? `${textareaId}-description` : undefined;

  return (
    <FieldWrapper
      id={textareaId}
      label={label}
      error={error}
      helperText={helperText}
      descriptionId={descriptionId}
      required={required}
      surface={surface}
      wrapperClassName={wrapperClassName}
    >
      <textarea
        ref={ref}
        id={textareaId}
        rows={rows}
        required={required}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={descriptionId}
        className={getFieldControlClasses({
          surface,
          hasError: Boolean(error),
          className: `min-h-28 resize-y ${className ?? ""}`.trim(),
        })}
        {...props}
      />
    </FieldWrapper>
  );
}
