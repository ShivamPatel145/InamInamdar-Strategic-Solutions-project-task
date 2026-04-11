"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

type PageRevealProps = {
  children: ReactNode;
};

export function PageReveal({ children }: PageRevealProps) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
