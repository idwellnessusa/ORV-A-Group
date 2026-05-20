"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import RevealText from "./RevealText";
import Grain from "./Grain";
import { CONTACT } from "@/lib/constants";

type FormStatus = "idle" | "loading" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  phone: string;
  business: string;
  message: string;
}

const initialForm: FormData = { name: "", email: "", phone: "", business: "", message: "" };

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function Contact() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [focused, setFocused] = useState<string | null>(null);

  const validate = (): boolean => {
    const errs: Partial<FormData> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!validateEmail(form.email)) errs.email = "Please enter a valid email";
    if (!form.message.trim()) errs.message = "Message is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm(initialForm);
      } else {
        // Fallback: open mailto
        const subject = encodeURIComponent(`Consultation Request — ${form.business || form.name}`);
        const body = encodeURIComponent(
          `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nBusiness: ${form.business}\n\n${form.message}`
        );
        window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
        setStatus("success");
        setForm(initialForm);
      }
    } catch {
      // Fallback: open mailto
      const subject = encodeURIComponent(`Consultation Request — ${form.business || form.name}`);
      const body = encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nBusiness: ${form.business}\n\n${form.message}`
      );
      window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      setForm(initialForm);
    }
  };

  const inputStyle = (field: keyof FormData) => ({
    width: "100%",
    padding: "16px 0",
    background: "transparent",
    border: "none",
    borderBottom: `0.5px solid ${
      errors[field]
        ? "rgba(200,120,100,0.5)"
        : focused === field
        ? "var(--gold)"
        : "rgba(198,183,164,0.12)"
    }`,
    color: "var(--ivory)",
    fontFamily: "var(--sans)",
    fontSize: 14,
    fontWeight: 300,
    outline: "none",
    transition: "border-color 0.4s ease",
    letterSpacing: 0.5,
  });

  const labelStyle = {
    fontFamily: "var(--sans)",
    fontSize: 9,
    letterSpacing: 3,
    textTransform: "uppercase" as const,
    color: "var(--muted)",
    marginBottom: 4,
    display: "block",
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden"
      style={{
        padding: "clamp(120px,16vw,240px) clamp(24px,5vw,80px)",
        background: "var(--black)",
      }}
    >
      {/* Ambient glow */}
      <motion.div
        animate={{ opacity: [0.04, 0.1, 0.04] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 45% at 50% 50%, rgba(198,183,164,0.08) 0%, transparent 70%)",
        }}
      />
      <Grain opacity={0.025} />

      <div className="relative z-[2] max-w-[1100px] mx-auto">
        <div
          className="grid gap-16 lg:gap-24"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))",
          }}
        >
          {/* Left: CTA text + contact info */}
          <div>
            <RevealText>
              <div
                className="mb-[52px] opacity-50 mx-0"
                style={{
                  width: "0.5px",
                  height: 72,
                  background: "linear-gradient(to bottom, transparent, var(--gold), transparent)",
                }}
              />
            </RevealText>
            <RevealText delay={0.15}>
              <h2
                className="font-serif font-light mb-6"
                style={{
                  fontSize: "clamp(32px, 5vw, 64px)",
                  lineHeight: 1.08,
                  color: "var(--ivory)",
                  letterSpacing: -0.5,
                }}
              >
                Your Presence Should Speak Before You Do.
              </h2>
            </RevealText>
            <RevealText delay={0.25}>
              <p
                className="font-sans font-light max-w-[380px] mb-12"
                style={{
                  fontSize: "clamp(13px, 1.3vw, 15px)",
                  lineHeight: 1.9,
                  color: "var(--muted)",
                }}
              >
                We work with select founders and businesses. If that&apos;s you — let&apos;s talk.
              </p>
            </RevealText>

            {/* Contact info */}
            <RevealText delay={0.35}>
              <div className="flex flex-col gap-6">
                <div>
                  <p style={labelStyle}>Email</p>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="font-sans text-[14px] font-light no-underline transition-colors duration-400"
                    style={{ color: "var(--beige)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ivory)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--beige)")}
                  >
                    {CONTACT.email}
                  </a>
                </div>
                <div>
                  <p style={labelStyle}>Phone</p>
                  <a
                    href={CONTACT.phoneHref}
                    className="font-sans text-[14px] font-light no-underline transition-colors duration-400"
                    style={{ color: "var(--beige)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ivory)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--beige)")}
                  >
                    {CONTACT.phone}
                  </a>
                </div>
                <div>
                  <p style={labelStyle}>Instagram</p>
                  <a
                    href={CONTACT.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans text-[14px] font-light no-underline transition-colors duration-400"
                    style={{ color: "var(--beige)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ivory)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--beige)")}
                  >
                    {CONTACT.instagramHandle}
                  </a>
                </div>
              </div>
            </RevealText>
          </div>

          {/* Right: Form */}
          <RevealText delay={0.3}>
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center justify-center text-center min-h-[400px]"
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: 48 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-10"
                    style={{ height: "0.5px", background: "var(--gold)" }}
                  />
                  <h3
                    className="font-serif font-light mb-4"
                    style={{ fontSize: "clamp(24px, 3vw, 36px)", color: "var(--ivory)" }}
                  >
                    Thank you.
                  </h3>
                  <p
                    className="font-sans font-light max-w-[360px]"
                    style={{ fontSize: 14, lineHeight: 1.8, color: "var(--muted)" }}
                  >
                    Your inquiry has been received. We&apos;ll respond within 24 hours to discuss your vision.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-10 font-sans text-[9px] tracking-[3px] uppercase bg-transparent border-none cursor-pointer transition-colors duration-400"
                    style={{ color: "var(--gold)" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ivory)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--gold)")}
                  >
                    Send another inquiry
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="flex flex-col gap-8">
                    {/* Name */}
                    <div>
                      <label style={labelStyle}>Name *</label>
                      <input
                        type="text"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        onFocus={() => setFocused("name")}
                        onBlur={() => setFocused(null)}
                        style={inputStyle("name")}
                      />
                      {errors.name && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="font-sans text-[11px] mt-2"
                          style={{ color: "rgba(200,120,100,0.7)" }}
                        >
                          {errors.name}
                        </motion.p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label style={labelStyle}>Email *</label>
                      <input
                        type="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        onFocus={() => setFocused("email")}
                        onBlur={() => setFocused(null)}
                        style={inputStyle("email")}
                      />
                      {errors.email && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="font-sans text-[11px] mt-2"
                          style={{ color: "rgba(200,120,100,0.7)" }}
                        >
                          {errors.email}
                        </motion.p>
                      )}
                    </div>

                    {/* Phone + Business row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div>
                        <label style={labelStyle}>Phone</label>
                        <input
                          type="tel"
                          placeholder="+1 (000) 000-0000"
                          value={form.phone}
                          onChange={(e) => handleChange("phone", e.target.value)}
                          onFocus={() => setFocused("phone")}
                          onBlur={() => setFocused(null)}
                          style={inputStyle("phone")}
                        />
                      </div>
                      <div>
                        <label style={labelStyle}>Business</label>
                        <input
                          type="text"
                          placeholder="Company or brand name"
                          value={form.business}
                          onChange={(e) => handleChange("business", e.target.value)}
                          onFocus={() => setFocused("business")}
                          onBlur={() => setFocused(null)}
                          style={inputStyle("business")}
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label style={labelStyle}>Message *</label>
                      <textarea
                        placeholder="Tell us about your vision and what you're looking to achieve..."
                        rows={4}
                        value={form.message}
                        onChange={(e) => handleChange("message", e.target.value)}
                        onFocus={() => setFocused("message")}
                        onBlur={() => setFocused(null)}
                        style={{
                          ...inputStyle("message"),
                          resize: "vertical" as const,
                          minHeight: 100,
                        }}
                      />
                      {errors.message && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="font-sans text-[11px] mt-2"
                          style={{ color: "rgba(200,120,100,0.7)" }}
                        >
                          {errors.message}
                        </motion.p>
                      )}
                    </div>

                    {/* Submit */}
                    <button
                      onClick={handleSubmit}
                      disabled={status === "loading"}
                      className="w-full font-sans text-[9px] tracking-[3.5px] uppercase py-[18px] border-none cursor-pointer transition-all duration-500 mt-4 relative overflow-hidden"
                      style={{
                        background: status === "loading" ? "rgba(198,183,164,0.6)" : "var(--gold)",
                        color: "var(--black)",
                      }}
                      onMouseEnter={(e) => {
                        if (status !== "loading") e.currentTarget.style.background = "var(--ivory)";
                      }}
                      onMouseLeave={(e) => {
                        if (status !== "loading") e.currentTarget.style.background = "var(--gold)";
                      }}
                    >
                      {status === "loading" ? (
                        <motion.span
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          Sending...
                        </motion.span>
                      ) : (
                        "Request a Consultation"
                      )}
                    </button>

                    {status === "error" && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="font-sans text-[12px] text-center"
                        style={{ color: "rgba(200,120,100,0.7)" }}
                      >
                        Something went wrong. Please try again or email us directly.
                      </motion.p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </RevealText>
        </div>
      </div>
    </section>
  );
}
