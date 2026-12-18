"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";

export const AUTOMOTIVE_EASE = [0.22, 1, 0.36, 1] as const;

export interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  duration?: number;
}

/**
 * Scroll-triggered reveal wrapper using Framer Motion with reduced-motion support.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  yOffset = 24,
  duration = 0.65,
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration,
        delay,
        ease: AUTOMOTIVE_EASE,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
