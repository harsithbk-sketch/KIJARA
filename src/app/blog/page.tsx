import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { DecoCornerFrame, DecoDivider } from "@/components/ArtDeco";
import { DIVISIONS } from "@/lib/content";

export const metadata = {
  title: "Blog & Insights",
  description: "KIJARA journal and resources — articles and updates coming soon.",
};

export default function BlogPage() {
  return (
    <div className="py-20 sm:py-28 gold-ambient-bg">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <p className="font-heading text-[11px] font-bold uppercase tracking-[0.3em] text-[#F4BD48]">
          Journal & Resources
        </p>
        <h1 className="mt-3 font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white">
          Stories & Insights — <span className="text-gold-gradient">Coming Soon</span>
        </h1>
        <DecoDivider className="my-7" />

        <DecoCornerFrame className="mx-auto max-w-2xl text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F4BD48]/40 bg-[#050505] text-[#F4BD48]">
            <BookOpen className="h-5 w-5" />
          </span>
          <p className="mt-5 text-sm leading-relaxed text-[#E8E2D8]/82">
            We are preparing practical notes on AI Fundamentals, digital craft, and ecosystem
            milestones. Articles will be published here once our editorial series begins.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/#workshop" className="btn-gold">
              Explore First Workshop <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="btn-outline-gold">
              Contact Us
            </Link>
          </div>
        </DecoCornerFrame>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 text-left">
          {DIVISIONS.map((div) => (
            <a
              key={div.slug}
              href={div.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-card p-5"
            >
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#F4BD48]">
                Follow Updates
              </p>
              <p className="mt-1.5 font-heading text-sm font-bold text-white">{div.name}</p>
              <p className="mt-0.5 text-xs text-[#E8E2D8]/65">{div.instagramHandle}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
