"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import RevealText from "./RevealText";
import { useOnScreen } from "@/lib/hooks";

const PROJECTS = [
  {
    category: "Aesthetic Clinic",
    name: "Premium Aesthetic Clinic",
    desc: "Full repositioning. Luxury website. AI booking. Social direction. Miami.",
    tags: ["Branding", "Web", "AI"],
  },
  {
    category: "Dental Practice",
    name: "Luxury Dental Studio",
    desc: "From traditional practice to luxury wellness brand. Every touchpoint reimagined.",
    tags: ["Identity", "Ecosystem", "CX"],
  },
  {
    category: "Wellness Founder",
    name: "Wellness Industry Leader",
    desc: "Invisible expert to industry authority. Brand architecture and content direction.",
    tags: ["Founder", "Content", "Strategy"],
  },
  {
    category: "Beauty Brand",
    name: "Boutique Beauty Brand",
    desc: "End-to-end creation. Identity, e-commerce, social strategy, WhatsApp AI.",
    tags: ["Full Build", "E-Commerce", "AI"],
  },
];

const patterns = [
  "radial-gradient(circle at 30% 50%, rgba(198,183,164,0.06) 0%, transparent 55%)",
  "radial-gradient(circle at 70% 40%, rgba(168,155,138,0.05) 0%, transparent 50%)",
  "radial-gradient(circle at 50% 70%, rgba(198,183,164,0.05) 0%, transparent 50%)",
  "radial-gradient(circle at 40% 30%, rgba(168,155,138,0.04) 0%, transparent 45%)",
];

function WorkCard({ project, index }: { project: (typeof PROJECTS)[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const visible = useOnScreen(ref, 0.2);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={visible ? { opacity: 1 } : {}}
      transition={{ duration: 0.9, delay: index * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="grid min-h-[380px] cursor-pointer transition-[background] duration-600"
      style={{
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
        borderBottom: "1px solid rgba(198,183,164,0.04)",
        background: hovered ? "rgba(198,183,164,0.015)" : "transparent",
      }}
    >
      <div
        className="min-h-[280px] relative overflow-hidden flex items-center justify-center"
        style={{ background: patterns[index % 4] }}
      >
        <motion.div
          animate={{ scale: hovered ? 1.04 : 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="w-[65%] max-w-[300px] flex flex-col justify-end p-6"
          style={{
            aspectRatio: "4/3",
            border: "0.5px solid rgba(198,183,164,0.08)",
            background: "rgba(198,183,164,0.02)",
          }}
        >
          <div className="w-[55%] h-[5px] mb-[7px] rounded-sm" style={{ background: "rgba(198,183,164,0.06)" }} />
          <div className="w-[75%] h-[5px] mb-[7px] rounded-sm" style={{ background: "rgba(198,183,164,0.04)" }} />
          <div className="w-[35%] h-[5px] rounded-sm" style={{ background: "rgba(198,183,164,0.03)" }} />
        </motion.div>
      </div>
      <div
        className="flex flex-col justify-center"
        style={{ padding: "clamp(32px, 4vw, 56px)" }}
      >
        <p className="font-sans text-[9px] tracking-[4px] uppercase mb-4" style={{ color: "var(--muted)" }}>
          {project.category}
        </p>
        <h3
          className="font-serif font-light mb-3.5"
          style={{
            fontSize: "clamp(24px, 3vw, 36px)",
            color: "var(--ivory)",
            letterSpacing: 0.5,
          }}
        >
          {project.name}
        </h3>
        <p
          className="font-sans font-light mb-6"
          style={{
            fontSize: "clamp(12.5px, 1.2vw, 14px)",
            lineHeight: 1.8,
            color: "var(--muted)",
          }}
        >
          {project.desc}
        </p>
        <div className="flex gap-2.5 flex-wrap">
          {project.tags.map((t) => (
            <span
              key={t}
              className="font-sans text-[9px] tracking-[2px] uppercase px-3.5 py-[5px]"
              style={{ border: "0.5px solid rgba(198,183,164,0.1)", color: "var(--beige)" }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Work() {
  return (
    <section
      id="work"
      className="relative"
      style={{
        padding: "clamp(100px,14vw,200px) 0",
        background: "var(--black)",
      }}
    >
      <div className="max-w-[1200px] mx-auto" style={{ padding: "0 clamp(24px,5vw,80px)" }}>
        <RevealText>
          <p className="font-sans text-[10px] tracking-[6px] uppercase mb-7" style={{ color: "var(--muted)" }}>
            Selected Work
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
            Crafted for those who lead.
          </h2>
        </RevealText>
      </div>
      <div className="flex flex-col">
        {PROJECTS.map((p, i) => (
          <WorkCard key={i} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
