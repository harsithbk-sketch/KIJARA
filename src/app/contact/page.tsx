import React from "react";
import { Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import { DecoCornerFrame, DecoDivider } from "@/components/ArtDeco";
import { EnquiryForm } from "@/components/EnquiryForm";
import { DIVISIONS, SITE_CONTENT } from "@/lib/content";

export const metadata = {
  title: "Contact Us",
  description: "Connect with KIJARA via email, phone, WhatsApp, or enquiry form.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="gold-ambient-bg border-b border-[#F4BD48]/18 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.3em] text-[#F4BD48]">
            Contact KIJARA
          </p>
          <h1 className="mt-3 font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white">
            LET&apos;S <span className="text-gold-gradient">CONNECT.</span>
          </h1>
          <DecoDivider className="my-6" />
          <p className="mx-auto max-w-xl text-sm sm:text-base text-[#E8E2D8]/82">
            {SITE_CONTENT.contact.description}
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <DecoCornerFrame>
              <h2 className="mb-6 font-heading text-2xl font-bold text-white">Send an Enquiry</h2>
              <EnquiryForm showTypeSelector defaultType="general" />
            </DecoCornerFrame>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="gold-card p-7 space-y-5">
              <a href={SITE_CONTENT.contact.emailHref} className="group flex items-start gap-3.5">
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

              <a href={SITE_CONTENT.contact.phoneHref} className="group flex items-start gap-3.5">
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

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <a
                  href={SITE_CONTENT.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold flex-1 !py-3 !text-[10px]"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <a
                  href={SITE_CONTENT.contact.phoneHref}
                  className="btn-outline-gold flex-1 !py-3 !text-[10px]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#F4BD48]" /> Call Now
                </a>
              </div>
            </div>

            <div className="gold-card p-7">
              <h3 className="font-heading text-sm font-bold uppercase tracking-[0.2em] text-[#F4BD48]">
                Official Instagram
              </h3>
              <div className="mt-4 space-y-2.5">
                {DIVISIONS.map((div) => (
                  <a
                    key={div.slug}
                    href={div.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-[#F4BD48]/20 bg-[#050505] px-4 py-3 text-sm transition-colors hover:border-[#FFD978]"
                  >
                    <div>
                      <div className="font-heading text-xs font-bold text-white">{div.name}</div>
                      <div className="text-[11px] text-[#F4BD48]">{div.instagramHandle}</div>
                    </div>
                    <Instagram className="h-4 w-4 text-[#F4BD48]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
