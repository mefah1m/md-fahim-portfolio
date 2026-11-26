"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useSyncExternalStore } from "react";

import { MOTION } from "@/constants/motion";

export interface RevealProps {
  readonly children: React.ReactNode;
  readonly delay?: number;
  readonly className?: string;
}

const subscribe = (): (() => void) => () => undefined;

export function Reveal({
  children,
  delay = 0,
  className,
}: RevealProps): React.ReactElement {
  const isMounted = useSyncExternalStore(subscribe, () => true, () => false);
  const shouldReduceMotion = useReducedMotion();

  if (!isMounted) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : MOTION.revealDistance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? MOTION.fast : MOTION.slow,
        delay: shouldReduceMotion ? 0 : delay,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}
