import React from "react";
import Link from "next/link";
import { Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import { KijaraLogo } from "./ArtDeco";
import { DIVISIONS, SITE_CONTENT } from "@/lib/content";

export function Footer() {
  return (
    <footer className="relative border-t border-[#F4BD48]/22 bg-[#050505]">
      {/* Final brand statement ribbon */}
      <div className="border-b border-[#F4BD48]/14 bg-[#0B0A08] px-4 py-8 text-center">
        <p className="font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.26em] text-white">
          {SITE_CONTENT.officialTitle}
        </p>
        <p className="mt-2 font-heading text-[11px] font-semibold uppercase tracking-[0.32em] text-[#F4BD48]">
          {SITE_CONTENT.tagline}
        </p>
        <p className="mt-2 text-xs text-[#E8E2D8]/70">{SITE_CONTENT.finalStatement}</p>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Official Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex flex-col items-start gap-4" aria-label="KIJARA Home">
              <KijaraLogo variant="footer" />
              <div>
                <div className="font-heading text-lg font-extrabold tracking-[0.2em] text-white">
                  KIJARA
                </div>
                <div className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#F4BD48]">
                  {SITE_CONTENT.tagline}
                </div>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#E8E2D8]/75">
              {SITE_CONTENT.heroSupportText}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-[#F4BD48]">
              Explore
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#E8E2D8]/75">
              <li><Link href="/about" className="hover:text-[#FFD978]">About</Link></li>
              <li><Link href="/ecosystem" className="hover:text-[#FFD978]">Services</Link></li>
              <li><Link href="/blog" className="hover:text-[#FFD978]">Resources</Link></li>
              <li><Link href="/#workshop" className="hover:text-[#FFD978]">Workshops</Link></li>
              <li><Link href="/contact" className="hover:text-[#FFD978]">Contact</Link></li>
            </ul>
          </div>

          {/* Social / Divisions */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-[#F4BD48]">
              Divisions & Instagram
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#E8E2D8]/75">
              {DIVISIONS.map((div) => (
                <li key={div.slug}>
                  <a
                    href={div.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#FFD978]"
                  >
                    <Instagram className="h-4 w-4 shrink-0 text-[#F4BD48]" />
                    <span>{div.instagramHandle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-[11px] font-bold uppercase tracking-[0.22em] text-[#F4BD48]">
              Contact
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#E8E2D8]/80">
              <li>
                <a
                  href={SITE_CONTENT.contact.emailHref}
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-[#FFD978]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F4BD48]" />
                  <span className="break-all">{SITE_CONTENT.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONTENT.contact.phoneHref}
                  className="inline-flex items-start gap-2.5 transition-colors hover:text-[#FFD978]"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F4BD48]" />
                  <span>{SITE_CONTENT.contact.phone}</span>
                </a>
              </li>
            </ul>
            <a
              href={SITE_CONTENT.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#F4BD48]/45 bg-[#11100E] px-4 py-2 font-heading text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFD978] transition-colors hover:border-[#FFD978] hover:bg-[#F4BD48]/12"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#E8E2D8]/60 sm:flex-row">
          <p>© 2026 KIJARA. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#FFD978]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#FFD978]">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
