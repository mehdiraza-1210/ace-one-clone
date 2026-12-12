import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode, Ref } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonSurface = "default" | "dark";

interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  surface?: ButtonSurface;
  fullWidth?: boolean;
  className?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, Record<ButtonSurface, string>> = {
  primary: {
    default:
      "bg-brand-gradient text-on-accent shadow-cta hover:-translate-y-0.5 hover:shadow-cta-hover active:translate-y-0 active:scale-[0.98]",
    dark: "bg-brand-gradient text-on-accent shadow-cta hover:-translate-y-0.5 hover:shadow-cta-hover active:translate-y-0 active:scale-[0.98]",
  },
  secondary: {
    default:
      "bg-surface text-fg border border-border-control shadow-card hover:-translate-y-0.5 hover:border-accent hover:bg-tint active:translate-y-0",
    dark: "bg-white/10 text-on-dark ring-1 ring-white/30 backdrop-blur-md hover:-translate-y-0.5 hover:bg-white/20 active:translate-y-0",
  },
  ghost: {
    default: "bg-transparent text-fg hover:bg-tint hover:text-accent",
    dark: "bg-transparent text-on-dark/90 hover:bg-white/15 hover:text-on-dark",
  },
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 py-2 text-sm",
  md: "min-h-11 px-6 py-2.5 text-[15px]",
  lg: "min-h-12 px-7 py-3.5 text-base",
};

const OMITTED_DOM_PROPS = [
  "variant",
  "size",
  "surface",
  "fullWidth",
  "isLoading",
  "leftIcon",
  "rightIcon",
  "className",
  "children",
  "disabled",
  "href",
] as const;

function omitKeys<T extends object, K extends keyof T>(obj: T, keys: readonly K[]): Omit<T, K> {
  const copy = { ...obj };
  for (const key of keys) {
    delete copy[key];
  }
  return copy;
}

/**
 * Computes consistent button classes for both `<button>` and `<Link>` elements.
 */
export function buttonClasses({
  variant = "primary",
  size = "md",
  surface = "default",
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}): string {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-pill font-display font-semibold tracking-tight transition-all duration-200 select-none motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring-focus disabled:pointer-events-none disabled:opacity-50",
    VARIANT_CLASSES[variant][surface],
    SIZE_CLASSES[size],
    fullWidth && "w-full",
    className
  );
}

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  surface?: ButtonSurface;
  fullWidth?: boolean;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  children: ReactNode;
}

export type ButtonAsButtonProps = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined;
    ref?: Ref<HTMLButtonElement>;
  };

export type ButtonAsLinkProps = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps | "href"> & {
    href: string;
    disabled?: boolean;
    ref?: Ref<HTMLAnchorElement>;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

/**
 * Primary interactive button primitive supporting button and link semantics.
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    surface = "default",
    fullWidth = false,
    isLoading = false,
    leftIcon,
    rightIcon,
    className,
    children,
    disabled,
  } = props;

  const isDisabled = Boolean(disabled || isLoading);
  const classes = buttonClasses({
    variant,
    size,
    surface,
    fullWidth,
    className: cn(isDisabled && "pointer-events-none opacity-50", className),
  });

  const content = (
    <>
      {isLoading ? (
        <Loader2
          aria-hidden="true"
          className="size-4 shrink-0 animate-spin motion-reduce:animate-none"
        />
      ) : leftIcon ? (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center">
          {leftIcon}
        </span>
      ) : null}
      <span>{children}</span>
      {!isLoading && rightIcon ? (
        <span aria-hidden="true" className="inline-flex shrink-0 items-center">
          {rightIcon}
        </span>
      ) : null}
    </>
  );

  if (typeof props.href === "string") {
    const anchorProps = omitKeys(props, [...OMITTED_DOM_PROPS, "tabIndex"]);

    return (
      <Link
        href={props.href}
        className={classes}
        aria-disabled={isDisabled || undefined}
        tabIndex={isDisabled ? -1 : props.tabIndex}
        {...anchorProps}
      >
        {content}
      </Link>
    );
  }

  const buttonProps = omitKeys(props, [...OMITTED_DOM_PROPS, "type"]);

  return (
    <button
      type={props.type ?? "button"}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={classes}
      {...buttonProps}
    >
      {content}
    </button>
  );
}
