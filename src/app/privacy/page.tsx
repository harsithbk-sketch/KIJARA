import React from "react";
import { SITE_CONTENT } from "@/lib/content";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for KIJARA — The Official Ecosystem.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <p className="font-heading text-[11px] font-bold uppercase tracking-[0.28em] text-[#F4BD48]">
        Legal
      </p>
      <h1 className="mt-3 font-heading text-4xl font-extrabold text-white">Privacy Policy</h1>
      <p className="mt-2 text-xs text-[#E8E2D8]/60">Last updated: 2026</p>

      <div className="mt-10 space-y-6 rounded-2xl border border-[#F4BD48]/22 bg-[#11100E] p-8 text-sm leading-relaxed text-[#E8E2D8]/82">
        <p>
          KIJARA respects your privacy. This website is an informational brand and ecosystem portal
          for KIJARA Technology, KIJARA Tech Services, and KIJARA Experiences.
        </p>
        <p>
          When you submit an enquiry form, we collect only the name, email address, subject, and
          message you voluntarily provide so our team can respond to your request. We do not sell
          your personal information to third parties.
        </p>
        <p>
          External links (such as Instagram and WhatsApp) are governed by those platforms&apos; own
          privacy policies.
        </p>
        <p>
          For privacy questions or removal requests, contact us at{" "}
          <a href={SITE_CONTENT.contact.emailHref} className="text-[#FFD978] hover:underline">
            {SITE_CONTENT.contact.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
