"use client";

import { useRef, ReactNode } from "react";
import { motion } from "framer-motion";
import { useOnScreen } from "@/lib/hooks";

interface RevealTextProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export default function RevealText({ children, delay = 0, className = "" }: RevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(ref, 0.2);
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 40 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
