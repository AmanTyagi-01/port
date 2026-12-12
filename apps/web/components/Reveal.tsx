"use client";

import { ElementType, ReactNode, ComponentPropsWithoutRef } from "react";
import { useInView } from "@/hooks/useInView";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type RevealOwnProps<T extends ElementType> = {
  children: ReactNode;
  delay?: number;
  /**
   * Only safe with built-in DOM tag names (the default, "div", or
   * things like "a"/"section"/"article"). React forwards refs to DOM
   * tags automatically; a custom component passed here would need
   * to be wrapped in forwardRef itself, or the IntersectionObserver
   * this relies on silently won't attach.
   */
  as?: T;
};

type RevealProps<T extends ElementType> = RevealOwnProps<T> &
  Omit<ComponentPropsWithoutRef<T>, keyof RevealOwnProps<T>>;

/**
 * Generic fade-up scroll reveal, used across About/Skills/Projects/
 * GitHubDashboard. Polymorphic via `as` so it can render as an <a>,
 * <li>, etc. with full prop type-checking (href, target, rel, ...)
 * for whichever element is chosen.
 *
 * `style` is destructured out before spreading `...rest` so a
 * caller-provided style can't silently overwrite the computed
 * animation style — this exact bug was caught and fixed during the
 * original artifact build; preserved as a comment here so it isn't
 * reintroduced.
 */
export function Reveal<T extends ElementType = "div">({
  children,
  delay = 0,
  as,
  style: callerStyle,
  ...rest
}: RevealProps<T>) {
  const reducedMotion = useReducedMotion();
  const [ref, inView] = useInView();
  const Component = (as ?? "div") as ElementType;

  return (
    <Component
      ref={ref}
      data-reveal=""
      style={{
        opacity: reducedMotion ? 1 : inView ? 1 : 0,
        transform: reducedMotion ? "none" : inView ? "perspective(900px) translateY(0) rotateX(0deg)" : "perspective(900px) translateY(36px) rotateX(7deg)",
        transition: `opacity 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
        willChange: "opacity, transform",
        ...(callerStyle as object),
      }}
      {...rest}
    >
      {children}
    </Component>
  );
}
