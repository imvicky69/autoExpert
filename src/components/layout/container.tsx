import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ContainerElement = "div" | "section" | "main" | "header" | "footer" | "article";

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ContainerElement;
  children: ReactNode;
}

/**
 * Centered layout container constrained to the global 1280px max width
 * with responsive horizontal gutter spacing from design tokens.
 */
export function Container({
  as = "div",
  className,
  children,
  ...props
}: ContainerProps) {
  const Component: ElementType = as;

  return (
    <Component
      className={cn("mx-auto w-full max-w-site px-gutter", className)}
      {...props}
    >
      {children}
    </Component>
  );
}
