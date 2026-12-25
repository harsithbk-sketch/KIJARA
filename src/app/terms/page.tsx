import React from "react";
import { SITE_CONTENT } from "@/lib/content";

export const metadata = {
  title: "Terms of Use",
  description: "Terms of Use for KIJARA — The Official Ecosystem.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <p className="font-heading text-[11px] font-bold uppercase tracking-[0.28em] text-[#F4BD48]">
        Legal
      </p>
      <h1 className="mt-3 font-heading text-4xl font-extrabold text-white">Terms of Use</h1>
      <p className="mt-2 text-xs text-[#E8E2D8]/60">Last updated: 2026</p>

      <div className="mt-10 space-y-6 rounded-2xl border border-[#F4BD48]/22 bg-[#11100E] p-8 text-sm leading-relaxed text-[#E8E2D8]/82">
        <p>
          By accessing the KIJARA website, you agree to use its content for lawful informational
          purposes only.
        </p>
        <p>
          KIJARA is an evolving startup ecosystem. Information regarding upcoming workshops,
          services, digital products, events, or trips is provided for general overview and may be
          updated as offerings are finalized. Nothing on this site constitutes a binding booking or
          offer unless explicitly confirmed.
        </p>
        <p>
          All brand assets—including the official KIJARA logo, name, and original copy—remain the
          property of KIJARA and may not be reproduced without permission.
        </p>
        <p>
          Questions? Email{" "}
          <a href={SITE_CONTENT.contact.emailHref} className="text-[#FFD978] hover:underline">
            {SITE_CONTENT.contact.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
