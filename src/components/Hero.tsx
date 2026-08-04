"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/content/site";
import { MapsCta, WhatsAppCta } from "./CtaButtons";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden"
    >
      <Image
        src="/hero-laundry.jpg"
        alt="Pakaian bersih tersusun rapi setelah laundry"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{ background: "var(--hero-overlay)" }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-24 pt-32 sm:px-8 sm:pb-28">
        <motion.p
          className="font-display text-4xl font-semibold tracking-tight text-ink-on-brand sm:text-5xl md:text-6xl lg:text-7xl"
          style={{ letterSpacing: "-0.03em" }}
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          {site.brand}
        </motion.p>

        <motion.h1
          className="mt-4 max-w-xl font-sans text-xl font-medium leading-snug text-ink-on-brand/95 sm:text-2xl"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: reduce ? 0 : 0.12,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {site.headline}
        </motion.h1>

        <motion.p
          className="mt-3 max-w-md text-base leading-relaxed text-ink-on-brand/80 sm:text-lg"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.75,
            delay: reduce ? 0 : 0.22,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {site.tagline}
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: reduce ? 0 : 0.32,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          <WhatsAppCta size="lg" />
          <MapsCta
            size="lg"
            className="border-ink-on-brand/35 bg-ink-on-brand/10 text-ink-on-brand hover:border-ink-on-brand/60 hover:bg-ink-on-brand/20"
          />
        </motion.div>
      </div>
    </section>
  );
}
