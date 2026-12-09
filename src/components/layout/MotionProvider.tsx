"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";

export interface MotionProviderProps {
  children: ReactNode;
}

/**
 * Enforces the user's OS reduced-motion preference across all Framer Motion animations.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
