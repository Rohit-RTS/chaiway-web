import React from "react";
import { motion } from "framer-motion";
import { Phone, ArrowRight } from "lucide-react";
import { buildWhatsAppLink, CONTACT } from "@/lib/contact";
import { useIsMobile } from "@/hooks/use-mobile";

export function ContactHero() {
  const isMobile = useIsMobile();

  return (
    <section className="relative min-h-[72vh] flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden text-center">
      <div className="absolute inset-0 -z-10" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(244,123,0,0.18), transparent 60%), linear-gradient(180deg,#080604 0%,#14100c 100%)" }} />
      <div className="absolute inset-0 -z-10 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(to right,#fff 1px,transparent 1px),linear-gradient(to bottom,#fff 1px,transparent 1px)", backgroundSize: "60px 60px" }} />

      <div className="absolute bottom-4 left-0 right-0 text-center -z-10 pointer-events-none overflow-hidden">
        <span className="text-[100px] sm:text-[160px] lg:text-[200px] font-black text-chai-orange/[0.03] font-display leading-none select-none">
          CONTACT
        </span>
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 w-full flex flex-col items-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: isMobile ? 0.3 : 0.45 }}
          className="chip inline-flex mb-6"
        >
          <Phone className="h-3.5 w-3.5 text-chai-gold" />
          Get in Touch
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: isMobile ? 12 : 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: isMobile ? 0.38 : 0.6, delay: isMobile ? 0.04 : 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] text-chai-cream tracking-tight"
        >
          Let's Start Your{" "}
          <span className="text-gradient-orange-shimmer inline-block">Chai Journey</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: isMobile ? 10 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: isMobile ? 0.35 : 0.55, delay: isMobile ? 0.08 : 0.16 }}
          className="mt-6 text-base sm:text-xl text-chai-muted max-w-xl leading-relaxed mx-auto"
        >
          Franchise enquiries, location queries, or partnership discussions — our team responds within 24 hours. Fill in the form or reach us directly.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: isMobile ? 0.32 : 0.45, delay: isMobile ? 0.12 : 0.25 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <a
            href={buildWhatsAppLink("Hi! I'd like to know more about Chaiway franchise.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-chai-orange to-chai-gold px-7 py-3.5 text-sm font-bold text-[#1a0e00] shadow-[0_10px_30px_-6px_rgba(244,123,0,0.6)] hover:shadow-[0_16px_40px_-6px_rgba(244,123,0,0.9)] hover:-translate-y-0.5 transition-[transform,box-shadow] duration-300"
          >
            WhatsApp Now <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={`tel:${CONTACT.phonePrimary.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 rounded-full border border-chai-orange/35 px-7 py-3.5 text-sm font-semibold text-chai-cream hover:bg-chai-orange/10 hover:border-chai-orange/60 transition-[background-color,border-color] duration-300"
          >
            <Phone className="h-4 w-4 text-chai-orange" /> Call Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
