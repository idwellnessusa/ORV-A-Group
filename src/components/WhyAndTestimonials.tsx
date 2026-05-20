"use client";

import { motion } from "framer-motion";
import RevealText from "./RevealText";
import Stagger from "./Stagger";
import Grain from "./Grain";
import { staggerChild } from "@/lib/hooks";

const POINTS = [
  { title: "Not an Agency", desc: "Infrastructure. Systems. Perception. Architected." },
  { title: "Psychology-First", desc: "Every decision rooted in behavioral intelligence." },
  { title: "AI-Native", desc: "Intelligent systems embedded at every layer." },
  { title: "Luxury as Baseline", desc: "Premium is not an upgrade. It's the standard." },
  { title: "Complete Ecosystems", desc: "Full operational, digital, and brand architecture." },
  { title: "Founder-Centric", desc: "Your brand is your legacy. We treat it as such." },
];

export function WhyOrvea() {
  return (
    <section
      className="relative"
      style={{
        padding: "clamp(100px,14vw,200px) clamp(24px,5vw,80px)",
        background: "var(--black)",
      }}
    >
      <Grain opacity={0.02} />
      <div className="max-w-[1100px] mx-auto relative">
        <RevealText>
          <p
            className="font-sans text-[10px] tracking-[6px] uppercase mb-7 text-center"
            style={{ color: "var(--muted)" }}
          >
            The Difference
          </p>
        </RevealText>
        <RevealText delay={0.1}>
          <h2
            className="font-serif font-light text-center"
            style={{
              fontSize: "clamp(28px, 5vw, 60px)",
              lineHeight: 1.12,
              color: "var(--ivory)",
              marginBottom: 88,
              letterSpacing: -0.5,
            }}
          >
            Why ORVÉA
          </h2>
        </RevealText>
        <Stagger stagger={0.06}>
          <div
            className="grid gap-8"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
            }}
          >
            {POINTS.map((p, i) => (
              <motion.div
                key={i}
                variants={staggerChild}
                className="pt-8"
                style={{ borderTop: "0.5px solid rgba(198,183,164,0.06)" }}
              >
                <h3
                  className="font-serif font-normal mb-2.5"
                  style={{
                    fontSize: "clamp(18px, 2vw, 24px)",
                    color: "var(--ivory)",
                    letterSpacing: 0.3,
                  }}
                >
                  {p.title}
                </h3>
                <p className="font-sans text-[13px] leading-[1.7] font-light" style={{ color: "var(--muted)" }}>
                  {p.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </Stagger>
      </div>
    </section>
  );
}

const TESTIMONIALS = [
  {
    name: "Verified Client",
    role: "Aesthetic Medicine",
    text: "They restructured how our patients perceive us. A different caliber entirely.",
  },
  {
    name: "Verified Client",
    role: "Private Equity",
    text: "Like hiring an executive team with the taste of a creative director.",
  },
  {
    name: "Verified Client",
    role: "Wellness & Lifestyle",
    text: "From invisible to the most recognized name in my space.",
  },
];

export function Testimonials() {
  return (
    <section
      className="relative"
      style={{
        padding: "clamp(100px,14vw,200px) clamp(24px,5vw,80px)",
        background: "#0c0b09",
      }}
    >
      <Grain opacity={0.02} />
      <div className="max-w-[800px] mx-auto text-center relative">
        <RevealText>
          <p className="font-sans text-[10px] tracking-[6px] uppercase mb-7" style={{ color: "var(--muted)" }}>
            Perspectives
          </p>
        </RevealText>
        <div className="flex flex-col gap-12 mt-12">
          {TESTIMONIALS.map((t, i) => (
            <RevealText key={i} delay={i * 0.15}>
              <div className="py-11" style={{ borderTop: "0.5px solid rgba(198,183,164,0.05)" }}>
                <p
                  className="font-serif font-light italic mb-7"
                  style={{
                    fontSize: "clamp(19px, 2.5vw, 28px)",
                    lineHeight: 1.6,
                    color: "var(--ivory)",
                    letterSpacing: 0.2,
                  }}
                >
                  &ldquo;{t.text}&rdquo;
                </p>
                <p
                  className="font-sans text-[10px] tracking-[3px] uppercase mb-1"
                  style={{ color: "var(--gold)" }}
                >
                  {t.name}
                </p>
                <p className="font-sans text-[11px] tracking-[1px]" style={{ color: "var(--muted)" }}>
                  {t.role}
                </p>
              </div>
            </RevealText>
          ))}
        </div>
      </div>
    </section>
  );
}
