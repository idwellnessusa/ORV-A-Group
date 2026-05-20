"use client";

import { motion } from "framer-motion";
import RevealText from "./RevealText";
import Stagger from "./Stagger";
import Grain from "./Grain";
import { staggerChild } from "@/lib/hooks";

const metrics = [
  { num: "150+", label: "Projects" },
  { num: "96%", label: "Retention" },
  { num: "12", label: "Countries" },
  { num: "5×", label: "Avg. ROI" },
];

export default function About() {
  return (
    <section
      id="about"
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
            className="font-sans text-[10px] tracking-[6px] uppercase mb-7"
            style={{ color: "var(--muted)" }}
          >
            Philosophy
          </p>
        </RevealText>
        <RevealText delay={0.15}>
          <h2
            className="font-serif font-light max-w-[750px] mb-14"
            style={{
              fontSize: "clamp(28px, 5vw, 60px)",
              lineHeight: 1.12,
              color: "var(--ivory)",
              letterSpacing: -0.5,
            }}
          >
            We don&apos;t build brands.
            <br />
            We architect perception.
          </h2>
        </RevealText>
        <RevealText delay={0.25}>
          <p
            className="font-sans font-light max-w-[580px] opacity-85"
            style={{
              fontSize: "clamp(14px, 1.4vw, 16px)",
              lineHeight: 2,
              color: "var(--beige)",
            }}
          >
            ORVÉA exists at the intersection of aesthetics, intelligence, and
            infrastructure. Branding. AI systems. Automation. Digital presence.
            Operational architecture — unified under one vision. This is not
            decoration. It&apos;s the engineering of luxury perception.
          </p>
        </RevealText>

        <Stagger>
          <div
            className="grid gap-8 mt-[100px] pt-[60px]"
            style={{
              gridTemplateColumns:
                "repeat(auto-fit, minmax(min(100%, 180px), 1fr))",
              borderTop: "1px solid rgba(198,183,164,0.07)",
            }}
          >
            {metrics.map((m) => (
              <motion.div
                key={m.label}
                variants={staggerChild}
                className="text-center"
              >
                <p
                  className="font-serif font-light mb-1.5"
                  style={{
                    fontSize: "clamp(30px, 3.5vw, 44px)",
                    color: "var(--gold)",
                  }}
                >
                  {m.num}
                </p>
                <p
                  className="font-sans text-[9px] tracking-[3px] uppercase"
                  style={{ color: "var(--muted)" }}
                >
                  {m.label}
                </p>
              </motion.div>
            ))}
          </div>
        </Stagger>
      </div>
    </section>
  );
}
