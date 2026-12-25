import React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Instagram, Mail, MessageCircle } from "lucide-react";
import { DecoCornerFrame, SectionHeading } from "./ArtDeco";
import { EnquiryForm } from "./EnquiryForm";
import { SITE_CONTENT, type DivisionContent } from "@/lib/content";

export function DivisionView({ division }: { division: DivisionContent }) {
  return (
    <div>
      {/* Division Hero */}
      <section className="relative overflow-hidden border-b border-[#F4BD48]/20">
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={division.heroImage}
            alt={division.name}
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/90 to-[#050505]/55" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <Link
            href="/ecosystem"
            className="mb-7 inline-flex items-center gap-2 font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E8E2D8]/75 hover:text-[#FFD978]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Ecosystem
          </Link>

          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-[#F4BD48]/45 bg-[#050505]/80 px-3.5 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#FFD978]">
                Division {division.code} · {division.category}
              </span>
              <span className="rounded-full border border-white/20 bg-white/5 px-3 py-1 font-heading text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E8E2D8]">
                {division.statusLabel}
              </span>
            </div>

            <h1 className="mt-5 font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white">
              {division.name}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#E8E2D8]/82 sm:text-base">
              {division.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#enquire" className="btn-gold">
                Get In Touch
              </a>
              <a
                href={division.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold"
              >
                <Instagram className="h-4 w-4 text-[#F4BD48]" />
                {division.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-[#F4BD48]/14 bg-[#0B0A08] px-4 py-5 text-center">
        <p className="mx-auto max-w-4xl text-xs text-[#FFD978]/90 sm:text-sm">
          {division.visionNote}
        </p>
      </div>

      {/* Technology Workshop Highlight */}
      {division.slug === "technology" && (
        <section id="ai-fundamentals" className="border-b border-[#F4BD48]/16 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-[#F4BD48]/32 bg-[#11100E] p-7 sm:p-10">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#F4BD48]">
                {SITE_CONTENT.firstWorkshop.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-white">
                {SITE_CONTENT.firstWorkshop.title}
              </h2>
              <p className="mt-1 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-[#C58A25]">
                {SITE_CONTENT.firstWorkshop.subtitle}
              </p>
              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {SITE_CONTENT.firstWorkshop.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#E8E2D8]/90">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4BD48]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              id="prompt-engineering"
              className="mt-6 rounded-2xl border border-[#F4BD48]/22 bg-[#0B0A08] p-6"
            >
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.24em] text-[#F4BD48]">
                {SITE_CONTENT.firstWorkshop.comingNext.eyebrow} ·{" "}
                {SITE_CONTENT.firstWorkshop.comingNext.label}
              </p>
              <h3 className="mt-1.5 font-heading text-xl font-extrabold text-white">
                {SITE_CONTENT.firstWorkshop.comingNext.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#E8E2D8]/72">
                {SITE_CONTENT.firstWorkshop.comingNext.description}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Focus Areas */}
      <section id={division.slug === "tech-services" ? "marketing" : undefined} className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={`Division ${division.code} Direction`}
            title="Planned Focus Areas"
            subtitle="All offerings are being built thoughtfully and clearly marked until open."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {division.focusAreas.map((area, i) => (
              <div key={area.title} className="gold-card p-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-xs font-bold text-[#F4BD48]">0{i + 1}</span>
                  <span className="rounded-full border border-[#F4BD48]/30 bg-[#050505] px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#FFD978]">
                    {area.status}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-white">{area.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#E8E2D8]/75">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Section */}
      <section id="enquire" className="border-t border-[#F4BD48]/18 bg-[#0B0A08] py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.26em] text-[#F4BD48]">
              Connect With {division.shortName}
            </p>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-extrabold text-white">
              Open to Enquiries
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm text-[#E8E2D8]/85">
              {division.collaborationPrompts.map((p) => (
                <li key={p} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F4BD48]" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <a
                href={SITE_CONTENT.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold !px-4 !py-2.5 !text-[10px]"
              >
                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
              </a>
              <a
                href={SITE_CONTENT.contact.emailHref}
                className="btn-outline-gold !px-4 !py-2.5 !text-[10px]"
              >
                <Mail className="h-3.5 w-3.5 text-[#F4BD48]" /> Email
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DecoCornerFrame>
              <EnquiryForm
                defaultDivision={division.slug}
                defaultType="waitlist"
                showTypeSelector
                compact
              />
            </DecoCornerFrame>
          </div>
        </div>
      </section>
    </div>
  );
}
