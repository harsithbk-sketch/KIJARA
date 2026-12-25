import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, Lightbulb, Sparkles } from "lucide-react";
import { DecoCornerFrame, DecoDivider, KijaraLogo, SectionHeading } from "@/components/ArtDeco";
import { DIVISIONS, SITE_CONTENT } from "@/lib/content";

const ICONS = {
  book: BookOpen,
  lightbulb: Lightbulb,
  sparkles: Sparkles,
  compass: Compass,
};

export const metadata = {
  title: "About KIJARA",
  description: SITE_CONTENT.about.description,
};

export default function AboutPage() {
  return (
    <div>
      <section className="gold-ambient-bg border-b border-[#F4BD48]/18 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <KijaraLogo variant="section" className="mb-7" />
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.3em] text-[#F4BD48]">
            {SITE_CONTENT.about.eyebrow}
          </p>
          <h1 className="mt-3 font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white">
            {SITE_CONTENT.about.headingLine1}{" "}
            <span className="text-gold-gradient">{SITE_CONTENT.about.headingLine2}</span>
          </h1>
          <DecoDivider className="my-7" />
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#E8E2D8]/85">
            {SITE_CONTENT.about.description}
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-[#F4BD48]/25 bg-[#11100E] lg:col-span-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/about-traveller.svg"
              alt="Traveller overlooking modern skyline at golden hour"
              className="h-auto w-full object-cover"
            />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {SITE_CONTENT.about.features.map((feat) => {
              const Icon = ICONS[feat.icon];
              return (
                <DecoCornerFrame key={feat.title} className="p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#F4BD48]/40 bg-[#050505] text-[#F4BD48]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="mt-4 font-heading text-lg font-bold tracking-[0.06em] text-white">
                    {feat.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#E8E2D8]/75">
                    {feat.description}
                  </p>
                </DecoCornerFrame>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-[#F4BD48]/18 bg-[#0B0A08] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Three Official Divisions"
            title={
              <>
                One Identity. <span className="text-gold-gradient">A Vision to Grow.</span>
              </>
            }
          />
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {DIVISIONS.map((div) => (
              <div key={div.slug} className="gold-card flex flex-col p-7">
                <span className="font-heading text-xs font-bold tracking-[0.2em] text-[#F4BD48]">
                  DIVISION {div.code}
                </span>
                <h3 className="mt-3 font-heading text-2xl font-extrabold text-white">{div.name}</h3>
                <p className="mt-1 text-xs text-[#C58A25]">{div.category}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#E8E2D8]/75">{div.summary}</p>
                <Link
                  href={div.href}
                  className="mt-auto pt-6 font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-[#F4BD48] hover:text-[#FFD978]"
                >
                  Explore {div.shortName} →
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-gold">
              Get In Touch <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
