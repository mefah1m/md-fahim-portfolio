"use client";

import { motion, useReducedMotion } from "framer-motion";

import { MOTION } from "@/constants/motion";

export default function Loading(): React.ReactElement {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      className="flex min-h-32 items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <motion.p
        className="font-mono text-label text-text-muted"
        animate={shouldReduceMotion ? undefined : { opacity: [0.5, 1, 0.5] }}
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: MOTION.slow, repeat: Infinity, ease: "easeInOut" }
        }
      >
        Loading...
      </motion.p>
    </div>
  );
}
