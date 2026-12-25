"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Cpu,
  ImagePlus,
  Instagram,
  Lightbulb,
  Mail,
  MessageCircle,
  Package,
  Phone,
  Plane,
  Play,
  Send,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import { SectionHeading } from "./ArtDeco";
import { EnquiryForm } from "./EnquiryForm";
import { DIVISIONS, SITE_CONTENT } from "@/lib/content";

const CATEGORY_ICONS = {
  cpu: Cpu,
  package: Package,
  trending: TrendingUp,
  plane: Plane,
};

const ABOUT_ICONS = {
  book: BookOpen,
  lightbulb: Lightbulb,
  sparkles: Sparkles,
  compass: Compass,
};

export function HomeClient() {
  const [introOpen, setIntroOpen] = useState(false);

  return (
    <div className="overflow-hidden">
      {/* ======================= 1. HERO SECTION ======================= */}
      <section className="relative gold-ambient-bg pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-6"
            >
              <p className="inline-flex items-center gap-2 font-heading text-[11px] font-bold uppercase tracking-[0.3em] text-[#F4BD48]">
                <span className="h-px w-8 bg-[#F4BD48]" aria-hidden="true" />
                {SITE_CONTENT.heroEyebrow}
              </p>

              <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl xl:text-[4.15rem]">
                LEARN. BUILD.
                <br />
                TRAVEL. <span className="text-gold-gradient">GROW.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E8E2D8]/85 sm:text-lg">
                {SITE_CONTENT.heroSupportText}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5">
                <Link href="/ecosystem" className="btn-gold">
                  Explore Our Ecosystem
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => setIntroOpen(true)}
                  className="group inline-flex items-center gap-3 font-heading text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:text-[#FFD978]"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F4BD48]/55 bg-[#11100E] text-[#F4BD48] shadow-[0_0_22px_rgba(244,189,72,0.16)] transition-all group-hover:scale-105 group-hover:border-[#FFD978] group-hover:bg-[#F4BD48]/14">
                    <Play className="h-4 w-4 fill-current translate-x-[1px]" />
                  </span>
                  <span>Watch Introduction</span>
                </button>
              </div>
            </motion.div>

            {/* Right Cinematic Travel & Technology Composition */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.12 }}
              className="relative lg:col-span-6"
            >
              <div className="relative mx-auto max-w-[620px] overflow-hidden rounded-3xl border border-[#F4BD48]/22 bg-[#050505] shadow-[0_24px_80px_rgba(0,0,0,0.8),0_0_60px_rgba(244,189,72,0.1)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/hero-globe.svg"
                  alt="Golden illuminated globe with soaring airplane and skyline orbit representing KIJARA"
                  className="h-auto w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_58%,#050505_100%)]" />
              </div>
            </motion.div>
          </div>

          {/* ======================= 2. FOUR CATEGORY STRIP ======================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-12 overflow-hidden rounded-2xl border border-[#F4BD48]/28 bg-[#11100E]/92 shadow-[0_20px_50px_rgba(0,0,0,0.65)] backdrop-blur-md"
          >
            <div className="grid grid-cols-1 divide-y divide-[#F4BD48]/18 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {SITE_CONTENT.categories.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.icon];
                return (
                  <Link
                    key={cat.code}
                    href={cat.href}
                    className="group flex items-center justify-between gap-4 p-6 transition-colors hover:bg-[#F4BD48]/[0.06] sm:border-b sm:border-[#F4BD48]/14 lg:border-b-0"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F4BD48]/35 bg-[#050505] text-[#F4BD48] transition-colors group-hover:border-[#FFD978] group-hover:text-[#FFD978]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="font-heading text-[10px] font-semibold tracking-[0.2em] text-[#C58A25]">
                          {cat.division}
                        </span>
                        <h2 className="mt-0.5 font-heading text-sm font-bold tracking-[0.06em] text-white group-hover:text-[#FFD978]">
                          {cat.title}
                        </h2>
                        <p className="mt-0.5 text-xs text-[#E8E2D8]/70">{cat.description}</p>
                      </div>
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F4BD48]/35 text-[#F4BD48] transition-all group-hover:translate-x-0.5 group-hover:border-[#FFD978] group-hover:bg-[#F4BD48] group-hover:text-[#050505]">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ======================= 3. ABOUT + 2x2 FEATURES + GOLDEN CTA CARD ======================= */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Rounded Traveller Skyline Image */}
            <div className="lg:col-span-3">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-[#F4BD48]/25 bg-[#11100E] shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/about-traveller.svg"
                  alt="Traveller looking toward a modern city skyline with an airplane at golden hour"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Center About Copy + 2x2 Feature Grid */}
            <div className="rounded-2xl border border-[#F4BD48]/22 bg-[#11100E]/92 p-7 sm:p-9 lg:col-span-6">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-center">
                {/* About Text */}
                <div className="md:col-span-6">
                  <p className="font-heading text-[11px] font-bold uppercase tracking-[0.28em] text-[#F4BD48]">
                    {SITE_CONTENT.about.eyebrow}
                  </p>
                  <h2 className="mt-3 font-heading text-2xl sm:text-3xl font-extrabold leading-[1.15] text-white">
                    {SITE_CONTENT.about.headingLine1}
                    <br />
                    <span className="text-gold-gradient">{SITE_CONTENT.about.headingLine2}</span>
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#E8E2D8]/80">
                    {SITE_CONTENT.about.description}
                  </p>
                  <div className="mt-6">
                    <Link href="/about" className="btn-gold !px-6 !py-3 !text-[10.5px]">
                      Discover KIJARA
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Vertical Gold Divider + 2x2 Features */}
                <div className="border-t border-[#F4BD48]/18 pt-6 md:col-span-6 md:border-l md:border-t-0 md:pl-7 md:pt-0">
                  <div className="grid grid-cols-2 gap-4">
                    {SITE_CONTENT.about.features.map((feat) => {
                      const Icon = ABOUT_ICONS[feat.icon];
                      return (
                        <div key={feat.title} className="space-y-2.5">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F4BD48]/38 bg-[#050505] text-[#F4BD48]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <h3 className="font-heading text-[11px] font-bold tracking-[0.12em] text-white">
                              {feat.title}
                            </h3>
                            <p className="mt-0.5 text-[11px] leading-snug text-[#E8E2D8]/65">
                              {feat.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Far Right Vertical Golden Call-to-Action Card */}
            <div className="relative overflow-hidden rounded-2xl border border-[#F4BD48]/45 bg-[#0B0A08] p-7 shadow-[0_0_45px_rgba(244,189,72,0.12)] lg:col-span-3 flex flex-col justify-between">
              {/* Curved golden decorative light trail */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(244,189,72,0.28)_0%,rgba(197,138,37,0.06)_50%,transparent_75%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full border border-[#F4BD48]/20"
              />

              <div className="relative z-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F4BD48]/50 bg-[#F4BD48]/10 text-[#FFD978]">
                  <Send className="h-5 w-5" />
                </span>
                <h2 className="mt-5 font-heading text-2xl font-extrabold leading-tight text-white">
                  {SITE_CONTENT.goldenCta.heading}
                </h2>
                <p className="mt-3 text-xs leading-relaxed text-[#E8E2D8]/78">
                  {SITE_CONTENT.goldenCta.description}
                </p>
              </div>

              <div className="relative z-10 mt-6">
                <Link href="/contact" className="btn-gold w-full !px-5 !py-3 !text-[10.5px]">
                  {SITE_CONTENT.goldenCta.buttonLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================= 4. FIRST WORKSHOP SECTION ======================= */}
      <section
        id="workshop"
        className="border-y border-[#F4BD48]/18 bg-[#0B0A08] py-20 sm:py-24 gold-ambient-bg"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={SITE_CONTENT.firstWorkshop.eyebrow}
            title={
              <>
                {SITE_CONTENT.firstWorkshop.heading}:{" "}
                <span className="text-gold-gradient">{SITE_CONTENT.firstWorkshop.title}</span>
              </>
            }
            subtitle={SITE_CONTENT.firstWorkshop.subtitle}
          />

          <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left: Poster Frame (honestly labeled until original poster file is uploaded) */}
            <div className="lg:col-span-5">
              <div className="relative flex h-full min-h-[420px] flex-col items-center justify-center rounded-2xl border border-[#F4BD48]/45 bg-[#11100E] p-8 text-center shadow-[0_0_50px_rgba(244,189,72,0.14)]">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F4BD48]/40 bg-[#050505] text-[#F4BD48]">
                  <ImagePlus className="h-6 w-6" />
                </span>
                <p className="mt-5 font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#F4BD48]">
                  Official Poster Frame
                </p>
                <h3 className="mt-2 font-heading text-2xl font-extrabold text-white">
                  {SITE_CONTENT.firstWorkshop.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#E8E2D8]/70 max-w-xs">
                  Reserved for your exact original AI Fundamentals workshop poster. Upload the
                  image file to display it here untouched at{" "}
                  <code className="text-[#FFD978]">public/images/ai-fundamentals-poster.jpg</code>.
                </p>
                <span className="mt-5 rounded-full border border-[#F4BD48]/30 bg-[#050505] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFD978]">
                  90-Minute Beginner Workshop
                </span>
              </div>
            </div>

            {/* Right: Workshop Details */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#F4BD48]/22 bg-[#11100E]/92 p-7 sm:p-10 lg:col-span-7">
              <div>
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#F4BD48]">
                  What You Will Explore
                </p>
                <h3 className="mt-2 font-heading text-2xl sm:text-3xl font-extrabold text-white">
                  {SITE_CONTENT.firstWorkshop.title}
                </h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#C58A25]">
                  {SITE_CONTENT.firstWorkshop.subtitle}
                </p>

                <ul className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {SITE_CONTENT.firstWorkshop.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#E8E2D8]/90">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4BD48]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 rounded-xl border border-[#F4BD48]/18 bg-[#050505] px-4 py-3 text-xs text-[#E8E2D8]/70">
                  Dates, venue, fees, and registration details will be announced officially once
                  finalized.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/technology#ai-fundamentals" className="btn-gold">
                  Explore Workshop
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="https://www.instagram.com/kijara.technology/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-gold !text-[10.5px]"
                >
                  <Instagram className="h-4 w-4 text-[#F4BD48]" />
                  @kijara.technology
                </a>
              </div>
            </div>
          </div>

          {/* Coming Next Strip */}
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#F4BD48]/28 bg-[#11100E] p-6 sm:flex-row sm:items-center sm:p-7">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-heading text-[10px] font-bold uppercase tracking-[0.26em] text-[#F4BD48]">
                  {SITE_CONTENT.firstWorkshop.comingNext.eyebrow}
                </span>
                <span className="rounded-full border border-[#F4BD48]/35 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#FFD978]">
                  {SITE_CONTENT.firstWorkshop.comingNext.label}
                </span>
              </div>
              <h3 className="mt-2 font-heading text-xl sm:text-2xl font-extrabold text-white">
                {SITE_CONTENT.firstWorkshop.comingNext.title}
              </h3>
              <p className="mt-1 max-w-2xl text-xs sm:text-sm text-[#E8E2D8]/72">
                {SITE_CONTENT.firstWorkshop.comingNext.description}
              </p>
            </div>
            <Link
              href="/technology#prompt-engineering"
              className="btn-outline-gold shrink-0 !text-[10.5px]"
            >
              Learn More
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ======================= 5. THREE KIJARA DIVISIONS ======================= */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Three Official Divisions"
            title={
              <>
                One Identity. <span className="text-gold-gradient">Three Divisions.</span>
              </>
            }
            subtitle="Structured to grow thoughtfully across education, digital solutions, and curated experiences."
          />

          <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3">
            {DIVISIONS.map((div) => (
              <article key={div.slug} className="gold-card group flex flex-col overflow-hidden">
                <div className="relative aspect-[4/3] overflow-hidden border-b border-[#F4BD48]/18 bg-[#0B0A08]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={div.heroImage}
                    alt={div.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B09] via-[#0C0B09]/25 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-[#F4BD48]/45 bg-[#050505]/80 px-3 py-1 font-heading text-[10px] font-bold tracking-[0.16em] text-[#FFD978] backdrop-blur-sm">
                    {div.code}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F4BD48]">
                    {div.category}
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-extrabold text-white transition-colors group-hover:text-[#FFD978]">
                    {div.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#E8E2D8]/75">{div.summary}</p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                    <Link
                      href={div.href}
                      className="inline-flex items-center gap-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#F4BD48] hover:text-[#FFD978]"
                    >
                      Explore <ArrowUpRight className="h-4 w-4" />
                    </Link>
                    <a
                      href={div.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-[#E8E2D8]/70 hover:text-[#FFD978]"
                    >
                      <Instagram className="h-3.5 w-3.5 text-[#F4BD48]" />
                      {div.instagramHandle}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ======================= 6. CONTACT SECTION ======================= */}
      <section
        id="contact"
        className="border-t border-[#F4BD48]/18 bg-[#0B0A08] py-20 sm:py-24"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.28em] text-[#F4BD48]">
              Contact KIJARA
            </p>
            <h2 className="mt-3 font-heading text-4xl sm:text-5xl font-extrabold text-white">
              LET&apos;S <span className="text-gold-gradient">CONNECT.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#E8E2D8]/80">
              {SITE_CONTENT.contact.description}
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-[#F4BD48]/24 bg-[#11100E] p-6">
              <a
                href={SITE_CONTENT.contact.emailHref}
                className="group flex items-start gap-3.5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F4BD48]/35 bg-[#050505] text-[#F4BD48]">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#F4BD48]">
                    Email
                  </div>
                  <div className="break-all text-sm text-white group-hover:text-[#FFD978]">
                    {SITE_CONTENT.contact.email}
                  </div>
                </div>
              </a>

              <div className="h-px bg-white/10" />

              <a
                href={SITE_CONTENT.contact.phoneHref}
                className="group flex items-start gap-3.5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F4BD48]/35 bg-[#050505] text-[#F4BD48]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#F4BD48]">
                    Phone / WhatsApp
                  </div>
                  <div className="text-sm text-white group-hover:text-[#FFD978]">
                    {SITE_CONTENT.contact.phone}
                  </div>
                </div>
              </a>

              <div className="pt-2">
                <a
                  href={SITE_CONTENT.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold w-full !py-3 !text-[10.5px]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#F4BD48]/24 bg-[#11100E] p-7 sm:p-9 lg:col-span-7">
            <h3 className="mb-6 font-heading text-xl font-bold text-white">Send an Enquiry</h3>
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* Honest Introduction Video Modal */}
      <AnimatePresence>
        {introOpen && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/82 backdrop-blur-sm"
              onClick={() => setIntroOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              className="relative z-10 w-full max-w-lg rounded-3xl border border-[#F4BD48]/40 bg-[#11100E] p-8 text-center shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
              role="dialog"
              aria-modal="true"
              aria-label="KIJARA Introduction Video"
            >
              <button
                type="button"
                onClick={() => setIntroOpen(false)}
                aria-label="Close"
                className="absolute right-4 top-4 rounded-full p-2 text-[#E8E2D8]/70 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#F4BD48]/50 bg-[#F4BD48]/12 text-[#FFD978]">
                <Play className="h-6 w-6 fill-current translate-x-[1px]" />
              </span>
              <h3 className="mt-5 font-heading text-2xl font-extrabold text-white">
                Introduction Video Coming Soon
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#E8E2D8]/78">
                Our official KIJARA brand film is being prepared. In the meantime, explore our
                ecosystem or follow our divisions on Instagram for the latest updates.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/ecosystem"
                  onClick={() => setIntroOpen(false)}
                  className="btn-gold !px-6 !py-2.5 !text-[10.5px]"
                >
                  Explore Ecosystem
                </Link>
                <button
                  type="button"
                  onClick={() => setIntroOpen(false)}
                  className="btn-outline-gold !px-6 !py-2.5 !text-[10.5px]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
