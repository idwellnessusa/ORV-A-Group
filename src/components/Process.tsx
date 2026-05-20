"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import RevealText from "./RevealText";
import Grain from "./Grain";
import { useOnScreen } from "@/lib/hooks";

const STEPS = [
  { num: "01", title: "Discovery", desc: "We immerse in your world. Vision, audience, potential." },
  { num: "02", title: "Strategy", desc: "A bespoke roadmap aligning brand, systems, and presence." },
  { num: "03", title: "Positioning", desc: "Identity and language refined to communicate authority." },
  { num: "04", title: "Infrastructure", desc: "AI, websites, CRMs, pipelines — built to scale." },
  { num: "05", title: "Launch", desc: "Coordinated. Precise. Maximum impact." },
  { num: "06", title: "Evolution", desc: "Continuous refinement. Your brand compounds over time." },
];

function ProcessStep({ step, index }: { step: (typeof STEPS)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(ref, 0.3);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -15 }}
      animate={visible ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.9, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="flex mb-[52px] relative"
      style={{ gap: "clamp(24px, 4vw, 48px)" }}
    >
      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center relative z-[2]">
        <motion.div
          animate={visible ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.5, delay: index * 0.08 + 0.2 }}
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{
            border: "0.5px solid rgba(198,183,164,0.3)",
            background: "#0e0d0b",
          }}
        >
          <span className="font-sans text-[11px] tracking-[2px]" style={{ color: "var(--gold)" }}>
            {step.num}
          </span>
        </motion.div>
      </div>
      <div className="pt-2">
        <h3
          className="font-serif font-normal mb-2.5"
          style={{
            fontSize: "clamp(20px, 2.5vw, 28px)",
            color: "var(--ivory)",
            letterSpacing: 0.5,
          }}
        >
          {step.title}
        </h3>
        <p
          className="font-sans font-light max-w-[420px]"
          style={{
            fontSize: "clamp(12.5px, 1.2vw, 14px)",
            lineHeight: 1.8,
            color: "var(--muted)",
          }}
        >
          {step.desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function Process() {
  return (
    <section
      id="process"
      className="relative"
      style={{
        padding: "clamp(100px,14vw,200px) clamp(24px,5vw,80px)",
        background: "#0e0d0b",
      }}
    >
      <Grain opacity={0.02} />
      <div className="max-w-[900px] mx-auto relative">
        <RevealText>
          <p className="font-sans text-[10px] tracking-[6px] uppercase mb-7" style={{ color: "var(--muted)" }}>
            Process
          </p>
        </RevealText>
        <RevealText delay={0.1}>
          <h2
            className="font-serif font-light max-w-[500px]"
            style={{
              fontSize: "clamp(28px, 5vw, 60px)",
              lineHeight: 1.12,
              color: "var(--ivory)",
              marginBottom: 88,
              letterSpacing: -0.5,
            }}
          >
            Precision at every phase.
          </h2>
        </RevealText>
        <div className="relative">
          <div
            className="absolute top-0 bottom-0 hidden md:block"
            style={{
              left: 24,
              width: "0.5px",
              background: "rgba(198,183,164,0.06)",
            }}
          />
          {STEPS.map((s, i) => (
            <ProcessStep key={i} step={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
