"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import RevealText from "./RevealText";
import Grain from "./Grain";

export default function Editorial() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const lineWidth = useTransform(scrollYProgress, [0.2, 0.6], [0, 200]);

  return (
    <section
      ref={ref}
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        padding: "clamp(120px,16vw,240px) clamp(24px,5vw,80px)",
        background: "#0a0908",
      }}
    >
      <motion.div
        animate={{ opacity: [0.03, 0.08, 0.03] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 50%, rgba(198,183,164,0.06) 0%, transparent 70%)",
        }}
      />
      <motion.div
        animate={{ height: ["0%", "100%"] }}
        transition={{ duration: 3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-1/2 pointer-events-none"
        style={{
          width: "0.5px",
          background:
            "linear-gradient(to bottom, transparent, rgba(198,183,164,0.04), transparent)",
        }}
      />
      <Grain opacity={0.025} />

      <div className="relative z-[2] text-center max-w-[1000px]">
        <RevealText delay={0}>
          <p
            className="font-serif font-light"
            style={{
              fontSize: "clamp(32px, 6vw, 72px)",
              lineHeight: 1.15,
              color: "var(--ivory)",
              marginBottom: "clamp(40px, 6vw, 80px)",
              letterSpacing: -0.5,
            }}
          >
            Luxury is not decoration.
          </p>
        </RevealText>
        <RevealText delay={0.3}>
          <p
            className="font-serif font-light"
            style={{
              fontSize: "clamp(28px, 5vw, 64px)",
              lineHeight: 1.15,
              color: "var(--beige)",
              marginBottom: "clamp(40px, 6vw, 80px)",
              letterSpacing: -0.5,
            }}
          >
            Perception is the product.
          </p>
        </RevealText>
        <RevealText delay={0.6}>
          <p
            className="font-serif font-light italic"
            style={{
              fontSize: "clamp(22px, 3.5vw, 44px)",
              lineHeight: 1.15,
              color: "var(--muted)",
              letterSpacing: -0.5,
            }}
          >
            The brands people remember are never accidental.
          </p>
        </RevealText>
        <RevealText delay={0.9}>
          <motion.div
            style={{
              width: lineWidth,
              height: "0.5px",
              background: "var(--gold)",
              margin: "60px auto 0",
              opacity: 0.4,
            }}
          />
        </RevealText>
      </div>
    </section>
  );
}
