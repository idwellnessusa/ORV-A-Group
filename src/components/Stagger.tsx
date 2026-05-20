"use client";

import { useRef, ReactNode } from "react";
import { motion } from "framer-motion";
import { useOnScreen } from "@/lib/hooks";

interface StaggerProps {
  children: ReactNode;
  stagger?: number;
  className?: string;
}

export default function Stagger({ children, stagger = 0.08, className = "" }: StaggerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(ref, 0.1);
  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={visible ? "visible" : "hidden"}
      variants={{
        visible: { transition: { staggerChildren: stagger } },
        hidden: {},
      }}
    >
      {children}
    </motion.div>
  );
}
