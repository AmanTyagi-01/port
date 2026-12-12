"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";

/**
 * Route transition that never feels like a page change: the incoming
 * view cross-fades in with a gentle rise + de-blur while a champagne
 * hairline sweeps across the top, like turning a page in one
 * continuous document. Enter-only (no exit blank) so navigation
 * stays instant. MotionConfig reducedMotion="user" makes every
 * framer-motion animation in the tree respect the OS setting.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      {!reduced && (
        <motion.div
          key={`sweep-${pathname}`}
          aria-hidden
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-transparent via-[#C6A779] to-transparent"
        />
      )}
      <motion.div
        key={pathname}
        initial={reduced ? false : { opacity: 0, y: 26, scale: 0.995, filter: "blur(6px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        style={{ willChange: "opacity, transform, filter" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
