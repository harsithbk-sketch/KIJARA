"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";

export type EnquiryKind = "general" | "business" | "collaboration" | "waitlist";
export type EnquiryDivision = "ecosystem" | "technology" | "tech-services" | "experiences";

export function EnquiryForm({
  defaultType = "general",
  defaultDivision = "ecosystem",
  showTypeSelector = false,
  compact = false,
}: {
  defaultType?: EnquiryKind;
  defaultDivision?: EnquiryDivision;
  showTypeSelector?: boolean;
  compact?: boolean;
}) {
  const [type, setType] = useState<EnquiryKind>(defaultType);
  const [division, setDivision] = useState<EnquiryDivision>(defaultDivision);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot anti-spam
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{ referenceId: string; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          division,
          name,
          email,
          subject,
          message,
          website,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        referenceId?: string;
        message?: string;
      };
      if (!res.ok) {
        setError(data.error || "Unable to submit your enquiry right now.");
      } else {
        setSuccess({
          referenceId: data.referenceId || "KJR-SAVED",
          message:
            data.message ||
            "Your enquiry was saved locally. Automated email delivery will activate once an email provider is connected.",
        });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setWebsite("");
      }
    } catch {
      setError("Network error. Please try again or reach out via WhatsApp or email.");
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-2xl border border-[#F4BD48]/35 bg-[#11100E] p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-[#FFD978]" />
        <h3 className="mt-4 font-heading text-2xl font-bold text-white">Enquiry Saved</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#E8E2D8]/80">
          {success.message}
        </p>
        <p className="mt-4 font-mono text-xs tracking-[0.16em] text-[#F4BD48]">
          Ref: {success.referenceId}
        </p>
        <button
          type="button"
          onClick={() => setSuccess(null)}
          className="btn-outline-gold mt-6"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="kjr-website">Leave empty</label>
        <input
          id="kjr-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {showTypeSelector && (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { id: "general", label: "General" },
            { id: "business", label: "Business" },
            { id: "collaboration", label: "Collaborate" },
            { id: "waitlist", label: "Updates" },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setType(opt.id as EnquiryKind)}
              className={`rounded-full border py-2 font-heading text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                type === opt.id
                  ? "border-[#FFD978] bg-[#F4BD48]/16 text-[#FFD978]"
                  : "border-[#F4BD48]/22 bg-[#0C0B09] text-[#E8E2D8]/75 hover:border-[#F4BD48]/50"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="enq-name"
            className="mb-1.5 block font-heading text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4BD48]"
          >
            Name *
          </label>
          <input
            id="enq-name"
            required
            className="gold-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
          />
        </div>
        <div>
          <label
            htmlFor="enq-email"
            className="mb-1.5 block font-heading text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4BD48]"
          >
            Email *
          </label>
          <input
            id="enq-email"
            required
            type="email"
            className="gold-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
          />
        </div>
      </div>

      {showTypeSelector && (
        <div>
          <label
            htmlFor="enq-division"
            className="mb-1.5 block font-heading text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4BD48]"
          >
            Division
          </label>
          <select
            id="enq-division"
            className="gold-input"
            value={division}
            onChange={(e) => setDivision(e.target.value as EnquiryDivision)}
          >
            <option value="ecosystem">KIJARA Ecosystem</option>
            <option value="technology">KIJARA Technology</option>
            <option value="tech-services">KIJARA Tech Services</option>
            <option value="experiences">KIJARA Experiences</option>
          </select>
        </div>
      )}

      <div>
        <label
          htmlFor="enq-subject"
          className="mb-1.5 block font-heading text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4BD48]"
        >
          Subject *
        </label>
        <input
          id="enq-subject"
          required
          className="gold-input"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="How can we help?"
        />
      </div>

      <div>
        <label
          htmlFor="enq-message"
          className="mb-1.5 block font-heading text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F4BD48]"
        >
          Message *
        </label>
        <textarea
          id="enq-message"
          required
          rows={compact ? 3 : 4}
          className="gold-input resize-none"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your question, idea, or enquiry..."
        />
      </div>

      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={submitting} className="btn-gold w-full sm:w-auto">
          <Send className="h-3.5 w-3.5" />
          {submitting ? "Submitting..." : "Submit Enquiry"}
        </button>
        <p className="text-[11px] text-[#E8E2D8]/55">
          Saved to server storage; email delivery pending SMTP setup.
        </p>
      </div>
    </form>
  );
}
