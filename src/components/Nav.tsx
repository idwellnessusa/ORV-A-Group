"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { scrollToSection, useActiveSection, useScrolled, SECTION_IDS } from "@/lib/hooks";
import { CONTACT } from "@/lib/constants";

const NAV_LINKS = [
  { label: "About", id: "about" },
  { label: "Services", id: "services" },
  { label: "Process", id: "process" },
  { label: "Contact", id: "contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(60);
  const active = useActiveSection(SECTION_IDS);

  const handleNav = (id: string) => {
    setOpen(false);
    // Small delay to allow mobile menu to close first
    setTimeout(() => scrollToSection(id), open ? 100 : 0);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between h-20 transition-all duration-600"
        style={{
          padding: "0 clamp(24px, 5vw, 80px)",
          background: scrolled ? "rgba(18,16,14,0.92)" : "transparent",
          backdropFilter: scrolled ? "blur(24px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(198,183,164,0.06)" : "none",
        }}
      >
        {/* Logo */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-serif text-[20px] tracking-[6px] text-brand-ivory font-light bg-transparent border-none cursor-pointer"
        >
          ORVÉA
        </button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className="bg-transparent border-none font-sans text-[10px] tracking-[3px] uppercase transition-colors duration-400 cursor-pointer"
              style={{
                color: active === link.id ? "var(--ivory)" : "var(--muted)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--ivory)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color =
                  active === link.id ? "var(--ivory)" : "var(--muted)")
              }
            >
              {link.label}
              {active === link.id && (
                <motion.div
                  layoutId="activeNav"
                  className="h-[0.5px] mt-1"
                  style={{ background: "var(--gold)" }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
            </button>
          ))}
          <button
            onClick={() => handleNav("contact")}
            className="font-sans text-[9px] tracking-[3px] uppercase px-[30px] py-[10px] border-none cursor-pointer transition-all duration-500"
            style={{ color: "var(--black)", background: "var(--gold)" }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "var(--ivory)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "var(--gold)")
            }
          >
            Begin
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden bg-transparent border-none cursor-pointer p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <div
            className="w-[26px] h-[1.5px] transition-all duration-300"
            style={{
              background: "var(--ivory)",
              marginBottom: open ? 0 : 7,
              transform: open ? "rotate(45deg) translateY(0px)" : "none",
            }}
          />
          {!open && (
            <div
              className="w-[18px] h-[1.5px] transition-all duration-300"
              style={{ background: "var(--ivory)", marginBottom: 7 }}
            />
          )}
          <div
            className="w-[26px] h-[1.5px] transition-all duration-300"
            style={{
              background: "var(--ivory)",
              transform: open ? "rotate(-45deg) translateY(-1.5px)" : "none",
            }}
          />
        </button>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[999] flex flex-col items-center justify-center gap-7"
            style={{ background: "rgba(18,16,14,0.98)" }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => handleNav(link.id)}
                className="bg-transparent border-none font-serif text-[30px] tracking-[3px] font-light cursor-pointer"
                style={{
                  color:
                    active === link.id ? "var(--gold)" : "var(--ivory)",
                }}
              >
                {link.label}
              </motion.button>
            ))}

            {/* Separator + social */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-5 w-10 h-[1px]"
              style={{ background: "rgba(198,183,164,0.15)" }}
            />
            <motion.a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="font-sans text-[10px] tracking-[3px] uppercase no-underline"
              style={{ color: "var(--muted)" }}
            >
              Instagram
            </motion.a>
            <motion.a
              href={`tel:${CONTACT.phoneHref}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="font-sans text-[10px] tracking-[3px] uppercase no-underline"
              style={{ color: "var(--muted)" }}
            >
              {CONTACT.phone}
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
