"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profile, metrics } from "@/content/profile";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-16">
      {/* Cartographic backdrop */}
      <div className="map-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -right-32 -top-20 h-[520px] w-[520px] rounded-full border border-line" />
      <div className="pointer-events-none absolute -right-10 top-24 h-[360px] w-[360px] rounded-full border border-line" />
      <div className="pointer-events-none absolute right-40 top-56 h-2 w-2 rounded-full bg-clay" />

      <div className="container-page relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
          className="flex items-center gap-3"
        >
          <span className="h-px w-10 bg-accent" />
          <span className="eyebrow">Urban &amp; Regional Planner · SPA New Delhi</span>
        </motion.div>

        <h1 className="display-1 mt-7 max-w-5xl">
          {["Planning cities", "with data,", "evidence &"].map((line, i) => (
            <span key={i} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.09, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
          <span className="block overflow-hidden">
            <motion.span
              className="block text-accent"
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, delay: 0.1 + 3 * 0.09, ease }}
            >
              climate resilience.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6, ease }}
          className="lede mt-9 max-w-2xl text-pretty"
        >
          {profile.positioning} I turn spatial data into planning decisions across
          resilience modelling, regional economics, housing, and infrastructure.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.72, ease }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 bg-ink px-7 py-3.5 font-mono text-xs uppercase tracking-label text-paper transition-colors duration-300 hover:bg-accent"
          >
            View selected work
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <Link
            href="/about"
            className="link-underline inline-flex items-center font-mono text-xs uppercase tracking-label text-ink-soft hover:text-ink"
          >
            About me
          </Link>
        </motion.div>

        {/* Metrics strip */}
        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-16 grid grid-cols-2 gap-px border border-line bg-line sm:mt-20 lg:grid-cols-4"
        >
          {metrics.map((m) => (
            <div key={m.label} className="bg-paper px-5 py-6">
              <dt className="font-serif text-3xl font-light text-ink sm:text-4xl">{m.value}</dt>
              <dd className="mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-wider text-muted">
                {m.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="container-page relative mt-14 hidden items-center gap-2 font-mono text-[11px] uppercase tracking-label text-muted sm:flex"
      >
        <ArrowDown className="h-4 w-4 animate-bounce" />
        Scroll to explore
      </motion.div>
    </section>
  );
}
