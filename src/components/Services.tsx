"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import RevealText from "./RevealText";
import Stagger from "./Stagger";
import Grain from "./Grain";
import { staggerChild } from "@/lib/hooks";

const SERVICES = [
  { title: "Brand Positioning", desc: "How you're perceived is how you're valued." },
  { title: "Luxury Website Design", desc: "Bespoke digital experiences. Cinematic precision." },
  { title: "Social Media Direction", desc: "Editorial narrative, not content calendars." },
  { title: "AI Automation Systems", desc: "Intelligence that scales without losing the human." },
  { title: "Founder Branding", desc: "Your name becomes your most valuable asset." },
  { title: "Google Presence", desc: "Visibility architecture across search and maps." },
  { title: "Client Experience Design", desc: "Every touchpoint, engineered for loyalty." },
  { title: "Business Infrastructure", desc: "Operational systems built for premium scale." },
  { title: "WhatsApp AI Systems", desc: "Automated engagement with elevated intelligence." },
  { title: "Content Direction", desc: "Communicating luxury without saying a word." },
  { title: "Digital Ecosystems", desc: "Web, social, automation, analytics — unified." },
  { title: "Premium Consulting", desc: "Strategic advisory for positioning and perception." },
];

function ServiceCard({ title, desc, num }: { title: string; desc: string; num: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.div
      variants={staggerChild}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden transition-all duration-600"
      style={{
        padding: "clamp(28px, 3vw, 44px)",
        background: hovered ? "rgba(198,183,164,0.03)" : "transparent",
        border: "1px solid rgba(198,183,164,0.05)",
      }}
    >
      <motion.div
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 left-0 right-0"
        style={{ height: "0.5px", background: "var(--gold)", transformOrigin: "left" }}
      />
      <span className="font-sans text-[9px] tracking-[3px]" style={{ color: "rgba(198,183,164,0.25)" }}>
        {num}
      </span>
      <h3
        className="font-serif font-normal my-2.5 transition-colors duration-500"
        style={{
          fontSize: "clamp(18px, 2vw, 23px)",
          color: hovered ? "var(--gold)" : "var(--ivory)",
          letterSpacing: 0.3,
        }}
      >
        {title}
      </h3>
      <p className="font-sans text-[12.5px] leading-[1.7] font-light" style={{ color: "var(--muted)" }}>
        {desc}
      </p>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      className="relative"
      style={{
        padding: "clamp(100px,14vw,200px) clamp(24px,5vw,80px)",
        background: "var(--black)",
      }}
    >
      <Grain opacity={0.02} />
      <div className="max-w-[1200px] mx-auto relative">
        <RevealText>
          <p className="font-sans text-[10px] tracking-[6px] uppercase mb-7" style={{ color: "var(--muted)" }}>
            Capabilities
          </p>
        </RevealText>
        <RevealText delay={0.1}>
          <h2
            className="font-serif font-light max-w-[600px]"
            style={{
              fontSize: "clamp(28px, 5vw, 60px)",
              lineHeight: 1.12,
              color: "var(--ivory)",
              marginBottom: 88,
              letterSpacing: -0.5,
            }}
          >
            An ecosystem, not isolated services.
          </h2>
        </RevealText>
        <Stagger stagger={0.05}>
          <div
            className="grid gap-[1px]"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 340px), 1fr))",
            }}
          >
            {SERVICES.map((s, i) => (
              <ServiceCard
                key={i}
                title={s.title}
                desc={s.desc}
                num={String(i + 1).padStart(2, "0")}
              />
            ))}
          </div>
        </Stagger>
      </div>
    </section>
  );
}
