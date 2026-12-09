import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ContainerSize = "narrow" | "default" | "wide";
export type ContainerElement = "div" | "header" | "footer" | "main" | "article" | "nav";

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  size?: ContainerSize;
  as?: ContainerElement;
  children: ReactNode;
}

const SIZE_CLASSES: Record<ContainerSize, string> = {
  narrow: "max-w-4xl",
  default: "max-w-7xl",
  wide: "max-w-[90rem]",
};

/**
 * Responsive horizontal page container matching the agency 1280px grid and mobile gutters.
 */
export function Container({
  size = "default",
  as: Component = "div",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn("mx-auto w-full px-5 sm:px-6 lg:px-8", SIZE_CLASSES[size], className)}
      {...props}
    >
      {children}
    </Component>
  );
}
