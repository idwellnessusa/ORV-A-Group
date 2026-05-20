"use client";

import { scrollToSection } from "@/lib/hooks";
import { CONTACT } from "@/lib/constants";

const NAV = ["About", "Services", "Process", "Contact"];

export default function Footer() {
  const linkStyle = {
    display: "block",
    fontFamily: "var(--sans)",
    fontSize: 12.5,
    color: "var(--muted)",
    textDecoration: "none",
    marginBottom: 10,
    transition: "color 0.4s",
    background: "none",
    border: "none",
    padding: 0,
    cursor: "pointer",
    textAlign: "left" as const,
  };

  return (
    <footer
      className="border-t"
      style={{
        padding: "56px clamp(24px,5vw,80px) 28px",
        background: "var(--black)",
        borderColor: "rgba(198,183,164,0.04)",
      }}
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex justify-between items-start flex-wrap gap-10 mb-14">
          <div>
            <p
              className="font-serif text-[20px] tracking-[6px] font-light mb-2.5"
              style={{ color: "var(--ivory)" }}
            >
              ORVÉA
            </p>
            <p
              className="font-sans text-[10px] tracking-[2px] uppercase"
              style={{ color: "var(--muted)" }}
            >
              Creative Infrastructure
            </p>
          </div>

          <div className="flex gap-14 flex-wrap">
            <div>
              <p
                className="font-sans text-[9px] tracking-[3px] uppercase mb-4"
                style={{ color: "rgba(198,183,164,0.35)" }}
              >
                Navigate
              </p>
              {NAV.map((l) => (
                <button
                  key={l}
                  onClick={() => scrollToSection(l.toLowerCase())}
                  style={linkStyle}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ivory)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
                >
                  {l}
                </button>
              ))}
            </div>
            <div>
              <p
                className="font-sans text-[9px] tracking-[3px] uppercase mb-4"
                style={{ color: "rgba(198,183,164,0.35)" }}
              >
                Connect
              </p>
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                style={linkStyle}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ivory)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
              >
                Instagram
              </a>
              <a
                href={`mailto:${CONTACT.email}`}
                style={linkStyle}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ivory)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
              >
                {CONTACT.email}
              </a>
              <a
                href={CONTACT.phoneHref}
                style={linkStyle}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ivory)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
              >
                {CONTACT.phone}
              </a>
            </div>
          </div>
        </div>

        <div
          className="flex justify-between flex-wrap gap-4 pt-5"
          style={{ borderTop: "0.5px solid rgba(198,183,164,0.04)" }}
        >
          <p
            className="font-sans text-[10px] tracking-[1px]"
            style={{ color: "rgba(198,183,164,0.2)" }}
          >
            © 2026 ORVÉA Group
          </p>
          <p
            className="font-serif text-[12px] tracking-[1px] italic"
            style={{ color: "rgba(198,183,164,0.15)" }}
          >
            Perception changes everything.
          </p>
        </div>
      </div>
    </footer>
  );
}
