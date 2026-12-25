import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Instagram } from "lucide-react";
import { DecoCornerFrame, DecoDivider, KijaraLogo, SectionHeading } from "@/components/ArtDeco";
import { DIVISIONS, SITE_CONTENT } from "@/lib/content";

export const metadata = {
  title: "Our Ecosystem",
  description: SITE_CONTENT.finalStatement,
};

export default function EcosystemPage() {
  return (
    <div>
      <section className="gold-ambient-bg border-b border-[#F4BD48]/18 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.3em] text-[#F4BD48]">
            Our Ecosystem
          </p>
          <h1 className="mt-3 font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white">
            One Identity. <span className="text-gold-gradient">Three Divisions.</span>
          </h1>
          <DecoDivider className="my-7" />
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#E8E2D8]/82">
            {SITE_CONTENT.heroSupportText}
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <DecoCornerFrame className="text-center">
            <KijaraLogo variant="section" />
            <h2 className="mt-4 font-heading text-2xl sm:text-3xl font-extrabold tracking-[0.18em] text-gold-gradient">
              KIJARA
            </h2>
            <p className="mt-1 font-heading text-[10px] font-semibold uppercase tracking-[0.28em] text-[#F4BD48]">
              {SITE_CONTENT.tagline}
            </p>
            <div className="mx-auto my-8 h-10 w-px bg-gradient-to-b from-[#FFD978] to-[#F4BD48]/20" />

            <div className="grid grid-cols-1 gap-6 text-left md:grid-cols-3">
              {DIVISIONS.map((div) => (
                <div key={div.slug} className="gold-card flex flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#F4BD48]/40 px-2.5 py-0.5 font-heading text-[9px] font-bold uppercase tracking-[0.18em] text-[#FFD978]">
                      {div.pillar}
                    </span>
                    <span className="text-[10px] text-[#E8E2D8]/60">{div.statusLabel}</span>
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-extrabold text-white">
                    {div.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#F4BD48]">{div.category}</p>
                  <p className="mt-3 text-xs leading-relaxed text-[#E8E2D8]/75">{div.summary}</p>
                  <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5">
                    <Link
                      href={div.href}
                      className="inline-flex items-center gap-1 font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#F4BD48] hover:text-[#FFD978]"
                    >
                      Explore <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                    <a
                      href={div.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={div.instagramHandle}
                      className="text-[#E8E2D8]/70 hover:text-[#FFD978]"
                    >
                      <Instagram className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </DecoCornerFrame>
        </div>
      </section>

      <section className="border-t border-[#F4BD48]/18 bg-[#0B0A08] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Phased Growth"
            title="A Vision to Grow Step by Step"
            subtitle="We are building honestly—introducing new workshops, services, and experiences only when they are ready."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SITE_CONTENT.roadmap.map((step) => (
              <div key={step.phase} className="gold-card p-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading text-sm font-bold text-[#F4BD48]">{step.phase}</span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.16em] ${
                      step.status === "Active Now"
                        ? "border-[#FFD978]/60 bg-[#F4BD48]/14 text-[#FFD978]"
                        : "border-white/15 text-[#E8E2D8]/70"
                    }`}
                  >
                    {step.status}
                  </span>
                </div>
                <h3 className="mt-4 font-heading text-xl font-bold text-white">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#E8E2D8]/75">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-gold">
              Connect With Us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
