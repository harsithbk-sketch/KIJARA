import React from "react";
import { cn } from "@/lib/utils";

/**
 * Official KIJARA brand logo component.
 * Renders the exact uploaded asset (/images/kijara-logo.jpg, 854x539)
 * without cropping, stretching, distortion, or modification.
 */
export function KijaraLogo({
  variant = "header",
  className,
  priority = false,
}: {
  variant?: "header" | "hero" | "section" | "footer";
  className?: string;
  priority?: boolean;
}) {
  if (variant === "hero") {
    return (
      <div
        className={cn(
          "relative inline-flex items-center justify-center rounded-2xl border border-[#F4BD48]/50 bg-white p-4 shadow-[0_0_50px_rgba(244,189,72,0.22),0_18px_40px_rgba(0,0,0,0.55)]",
          className
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/kijara-logo.jpg"
          alt="KIJARA Official Logo"
          width={854}
          height={539}
          loading={priority ? "eager" : "lazy"}
          className="h-auto w-44 sm:w-52 object-contain select-none"
        />
      </div>
    );
  }

  if (variant === "section") {
    return (
      <div
        className={cn(
          "inline-flex items-center justify-center rounded-2xl border border-[#F4BD48]/40 bg-white p-3.5 shadow-[0_0_32px_rgba(244,189,72,0.16)]",
          className
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/kijara-logo.jpg"
          alt="KIJARA Official Logo"
          width={854}
          height={539}
          className="h-auto w-32 sm:w-40 object-contain select-none"
        />
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div
        className={cn(
          "inline-flex items-center justify-center rounded-xl border border-[#F4BD48]/40 bg-white px-3 py-2 shadow-[0_0_24px_rgba(244,189,72,0.14)]",
          className
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/kijara-logo.jpg"
          alt="KIJARA Official Logo"
          width={854}
          height={539}
          className="h-auto w-28 sm:w-32 object-contain select-none"
        />
      </div>
    );
  }

  // Header pill logo
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-full border border-[#F4BD48]/45 bg-white px-3 py-1 shadow-[0_0_16px_rgba(244,189,72,0.18)] transition-all duration-300 group-hover:border-[#FFD978]",
        className
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/kijara-logo.jpg"
        alt="KIJARA Official Logo"
        width={854}
        height={539}
        loading="eager"
        className="h-7 sm:h-8 w-auto object-contain select-none"
      />
    </div>
  );
}

export function DecoDivider({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center justify-center gap-3", className)} aria-hidden="true">
      <span className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent to-[#F4BD48]/70" />
      <span className="h-2 w-2 rotate-45 rounded-[2px] bg-[#F4BD48]" />
      <span className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent to-[#F4BD48]/70" />
    </div>
  );
}

export function DecoCornerFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border border-[#F4BD48]/24 bg-[#11100E]/90 p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.45)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-left")}>
      <p className="mb-3 font-heading text-[11px] font-semibold uppercase tracking-[0.28em] text-[#F4BD48]">
        {eyebrow}
      </p>
      <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#E8E2D8]/80">{subtitle}</p>
      )}
    </div>
  );
}
