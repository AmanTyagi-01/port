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
 * Premium scroll reveal: fade + rise + gentle 3D tilt + de-blur,
 * ease-out-expo cubic-bezier(0.16,1,0.3,1), transform/opacity/filter
 * only for 60fps. Stagger via `delay`.
 *
 * `style` is destructured out before spreading `...rest` so a
 * caller-provided style can't silently overwrite the computed
 * animation style.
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
  const shown = reducedMotion || inView;

  return (
    <Component
      ref={ref}
      data-reveal=""
      style={{
        opacity: shown ? 1 : 0,
        transform: shown
          ? "perspective(1000px) translateY(0) rotateX(0deg) scale(1)"
          : "perspective(1000px) translateY(42px) rotateX(8deg) scale(0.985)",
        filter: shown ? "blur(0px)" : "blur(6px)",
        transformOrigin: "50% 100%",
        transition: reducedMotion
          ? "none"
          : `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms, filter 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
        willChange: "opacity, transform, filter",
        ...(callerStyle as object),
      }}
      {...rest}
    >
      {children}
    </Component>
  );
}
