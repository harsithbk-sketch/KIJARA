"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { KijaraLogo } from "./ArtDeco";
import { DIVISIONS, SITE_CONTENT } from "@/lib/content";
import { cn } from "@/lib/utils";

const RESOURCES_LINKS = [
  { label: "AI Fundamentals Workshop", sub: "Our First Workshop", href: "/#workshop" },
  { label: "Prompt Engineering", sub: "Coming Next", href: "/technology#prompt-engineering" },
  { label: "Our Ecosystem", sub: "Architecture & Roadmap", href: "/ecosystem" },
  { label: "Contact & Enquiries", sub: "Connect With Us", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"services" | "resources" | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SITE_CONTENT.searchIndex.slice(0, 6);
    return SITE_CONTENT.searchIndex.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <nav
          aria-label="Primary navigation"
          className={cn(
            "mx-auto max-w-7xl rounded-full border transition-all duration-300 backdrop-blur-xl",
            scrolled
              ? "border-[#F4BD48]/38 bg-[#0B0A08]/92 shadow-[0_14px_44px_rgba(0,0,0,0.72),0_0_24px_rgba(244,189,72,0.08)]"
              : "border-white/15 bg-[#0D0C0A]/78 shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
          )}
        >
          <div className="flex h-16 sm:h-[72px] items-center justify-between gap-3 px-3 sm:px-5 lg:px-6">
            {/* Left: Official KIJARA Logo */}
            <Link href="/" className="group flex shrink-0 items-center gap-2.5" aria-label="KIJARA Home">
              <KijaraLogo variant="header" />
              <div className="flex flex-col leading-none">
                <span className="font-heading text-base sm:text-lg font-extrabold tracking-[0.2em] text-white transition-colors group-hover:text-[#FFD978]">
                  KIJARA
                </span>
                <span className="hidden xl:block mt-0.5 text-[7.5px] font-medium uppercase tracking-[0.2em] text-[#F4BD48]">
                  Learn • Build • Travel • Grow
                </span>
              </div>
            </Link>

            {/* Center: Desktop Links */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-7">
              <Link
                href="/"
                className={cn(
                  "font-heading text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors",
                  pathname === "/" ? "text-[#F4BD48]" : "text-[#E8E2D8] hover:text-[#FFD978]"
                )}
              >
                Home
              </Link>
              <Link
                href="/about"
                className={cn(
                  "font-heading text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors",
                  pathname === "/about" ? "text-[#F4BD48]" : "text-[#E8E2D8] hover:text-[#FFD978]"
                )}
              >
                About
              </Link>

              {/* SERVICES dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenMenu("services")}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  aria-expanded={openMenu === "services"}
                  onClick={() => setOpenMenu((m) => (m === "services" ? null : "services"))}
                  className={cn(
                    "flex items-center gap-1 font-heading text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors",
                    DIVISIONS.some((d) => d.href === pathname)
                      ? "text-[#F4BD48]"
                      : "text-[#E8E2D8] hover:text-[#FFD978]"
                  )}
                >
                  Services
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      openMenu === "services" && "rotate-180 text-[#F4BD48]"
                    )}
                  />
                </button>

                <AnimatePresence>
                  {openMenu === "services" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.16 }}
                      className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-4"
                    >
                      <div className="rounded-2xl border border-[#F4BD48]/30 bg-[#11100E]/98 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl">
                        {DIVISIONS.map((div) => (
                          <Link
                            key={div.slug}
                            href={div.href}
                            className="group flex items-start gap-3 rounded-xl px-4 py-3 transition-colors hover:bg-[#F4BD48]/10"
                          >
                            <span className="font-heading text-xs font-bold text-[#F4BD48] pt-0.5">
                              {div.code}
                            </span>
                            <div>
                              <div className="font-heading text-xs font-semibold text-white group-hover:text-[#FFD978]">
                                {div.name}
                              </div>
                              <div className="mt-0.5 text-[11px] text-[#E8E2D8]/65">
                                {div.category}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* RESOURCES dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setOpenMenu("resources")}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <button
                  type="button"
                  aria-expanded={openMenu === "resources"}
                  onClick={() => setOpenMenu((m) => (m === "resources" ? null : "resources"))}
                  className={cn(
                    "flex items-center gap-1 font-heading text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors",
                    pathname === "/ecosystem"
                      ? "text-[#F4BD48]"
                      : "text-[#E8E2D8] hover:text-[#FFD978]"
                  )}
                >
                  Resources
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform duration-200",
                      openMenu === "resources" && "rotate-180 text-[#F4BD48]"
                    )}
                  />
                </button>

                <AnimatePresence>
                  {openMenu === "resources" && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.16 }}
                      className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-4"
                    >
                      <div className="rounded-2xl border border-[#F4BD48]/30 bg-[#11100E]/98 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl">
                        {RESOURCES_LINKS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="group block rounded-xl px-4 py-2.5 transition-colors hover:bg-[#F4BD48]/10"
                          >
                            <div className="font-heading text-xs font-semibold text-white group-hover:text-[#FFD978]">
                              {item.label}
                            </div>
                            <div className="mt-0.5 text-[11px] text-[#E8E2D8]/65">{item.sub}</div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/blog"
                className={cn(
                  "font-heading text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors",
                  pathname === "/blog" ? "text-[#F4BD48]" : "text-[#E8E2D8] hover:text-[#FFD978]"
                )}
              >
                Blog
              </Link>
              <Link
                href="/contact"
                className={cn(
                  "font-heading text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors",
                  pathname === "/contact" ? "text-[#F4BD48]" : "text-[#E8E2D8] hover:text-[#FFD978]"
                )}
              >
                Contact
              </Link>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search KIJARA"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#E8E2D8] transition-colors hover:border-[#F4BD48]/60 hover:text-[#FFD978]"
              >
                <Search className="h-4 w-4" />
              </button>

              <Link
                href="/contact"
                className="hidden sm:inline-flex btn-gold !px-5 !py-2.5 !text-[10.5px]"
              >
                Get Started
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen((v) => !v)}
                aria-expanded={mobileOpen}
                aria-label="Toggle menu"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4BD48]/40 text-[#F4BD48] lg:hidden"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Collapsible Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-3xl border border-[#F4BD48]/28 bg-[#0E0D0B]/98 p-5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl lg:hidden"
            >
              <div className="space-y-1">
                {[
                  { label: "Home", href: "/" },
                  { label: "About", href: "/about" },
                  { label: "Our Ecosystem", href: "/ecosystem" },
                  { label: "First Workshop", href: "/#workshop" },
                  { label: "Blog", href: "/blog" },
                  { label: "Contact", href: "/contact" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "block rounded-xl px-4 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.16em]",
                      pathname === link.href
                        ? "bg-[#F4BD48]/12 text-[#FFD978]"
                        : "text-white hover:bg-white/5"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="my-2 border-y border-[#F4BD48]/15 py-2">
                  <p className="px-4 pb-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#F4BD48]">
                    Divisions
                  </p>
                  {DIVISIONS.map((d) => (
                    <Link
                      key={d.slug}
                      href={d.href}
                      className="flex items-center justify-between rounded-xl px-4 py-2.5 text-sm text-[#E8E2D8] hover:bg-white/5"
                    >
                      <span>{d.name}</span>
                      <span className="text-[10px] text-[#F4BD48]">{d.code}</span>
                    </Link>
                  ))}
                </div>
                <div className="pt-2">
                  <Link href="/contact" className="btn-gold w-full">
                    Get Started <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Overlay Modal */}
      <AnimatePresence>
        {searchOpen && (
          <div className="fixed inset-0 z-[80] flex items-start justify-center p-4 pt-24">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setSearchOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="relative z-10 w-full max-w-xl overflow-hidden rounded-3xl border border-[#F4BD48]/40 bg-[#11100E] shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
              role="dialog"
              aria-modal="true"
              aria-label="Search KIJARA"
            >
              <div className="flex items-center gap-3 border-b border-[#F4BD48]/18 px-5 py-4">
                <Search className="h-5 w-5 text-[#F4BD48]" />
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search divisions, workshops, contact..."
                  className="w-full bg-transparent text-sm text-white placeholder-[#E8E2D8]/45 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="rounded-full p-1.5 text-[#E8E2D8]/70 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto p-3">
                {searchResults.length === 0 ? (
                  <p className="p-6 text-center text-sm text-[#E8E2D8]/60">
                    No matching sections found.
                  </p>
                ) : (
                  searchResults.map((item) => (
                    <Link
                      key={item.href + item.title}
                      href={item.href}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-3 transition-colors hover:bg-[#F4BD48]/10"
                    >
                      <div>
                        <div className="font-heading text-sm font-semibold text-white">
                          {item.title}
                        </div>
                        <div className="text-xs text-[#E8E2D8]/65">{item.description}</div>
                      </div>
                      <span className="rounded-full border border-[#F4BD48]/30 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#F4BD48]">
                        {item.category}
                      </span>
                    </Link>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
