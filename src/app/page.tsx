"use client";

import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Editorial from "@/components/Editorial";
import Services from "@/components/Services";
import Process from "@/components/Process";
import { WhyOrvea, Testimonials } from "@/components/WhyAndTestimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <About />
      <Editorial />
      <Services />
      <Process />
      <WhyOrvea />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
