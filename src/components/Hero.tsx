"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { scrollToSection } from "@/lib/hooks";
import Grain from "./Grain";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 250]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative h-screen min-h-[760px] overflow-hidden flex items-center justify-center"
    >
      {/* Cinematic background */}
      <motion.div style={{ scale: bgScale }} className="absolute -inset-5">
        <div className="absolute inset-0" style={{ background: "var(--black)" }} />
        <motion.div
          animate={{ opacity: [0.2, 0.45, 0.2], scale: [1, 1.08, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -inset-20"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 42%, rgba(198,183,164,0.1) 0%, transparent 65%)",
          }}
        />
        <motion.div
          animate={{ opacity: [0.05, 0.12, 0.05], x: [-40, 40, -40] }}
          transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] right-[10%] w-1/2 h-[60%]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(212,197,176,0.07) 0%, transparent 70%)",
          }}
        />
        <motion.div
          animate={{ x: ["-100%", "250%"] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute top-[38%] w-[30%]"
          style={{
            height: "0.5px",
            background:
              "linear-gradient(90deg, transparent, rgba(198,183,164,0.1), transparent)",
          }}
        />
        <motion.div
          animate={{ x: ["250%", "-100%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute top-[62%] w-[25%]"
          style={{
            height: "0.5px",
            background:
              "linear-gradient(90deg, transparent, rgba(198,183,164,0.06), transparent)",
          }}
        />
        <Grain opacity={0.03} />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-[2] text-center px-6 max-w-[900px]"
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 48 }}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-[52px]"
          style={{ height: "0.5px", background: "var(--gold)" }}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="font-sans text-[10px] tracking-[6px] uppercase mb-10"
          style={{ color: "var(--muted)" }}
        >
          Creative Infrastructure
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif font-light leading-[1.05] mb-9"
          style={{
            fontSize: "clamp(38px, 7.5vw, 88px)",
            color: "var(--ivory)",
            letterSpacing: -1,
          }}
        >
          The Architecture
          <br />
          of Perception.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="font-sans font-light max-w-[440px] mx-auto mb-14 opacity-80"
          style={{
            fontSize: "clamp(13px, 1.4vw, 16px)",
            lineHeight: 1.9,
            color: "var(--beige)",
          }}
        >
          Luxury positioning, intelligent systems, and digital presence for
          founders and premium businesses.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="flex gap-5 justify-center flex-wrap"
        >
          <button
            onClick={() => scrollToSection("contact")}
            className="font-sans text-[9px] tracking-[3.5px] uppercase px-12 py-4 border-none cursor-pointer transition-all duration-500"
            style={{ background: "var(--gold)", color: "var(--black)" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "var(--ivory)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "var(--gold)")
            }
          >
            Book a Consultation
          </button>
          <button
            onClick={() => scrollToSection("services")}
            className="font-sans text-[9px] tracking-[3.5px] uppercase px-12 py-4 bg-transparent cursor-pointer transition-all duration-500"
            style={{
              border: "1px solid rgba(198,183,164,0.2)",
              color: "var(--beige)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--gold)";
              e.currentTarget.style.color = "var(--gold)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(198,183,164,0.2)";
              e.currentTarget.style.color = "var(--beige)";
            }}
          >
            Explore
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-11 left-1/2 -translate-x-1/2 text-center"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="mx-auto mb-[10px]"
          style={{
            width: "0.5px",
            height: 48,
            background:
              "linear-gradient(to bottom, rgba(198,183,164,0.4), transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}
