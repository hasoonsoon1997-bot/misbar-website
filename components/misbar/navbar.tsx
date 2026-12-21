"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, X } from "lucide-react";
import { useLanguage } from "./language-provider";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t, toggleLang } = useLanguage();
  const pathname = usePathname();
  const links = t.nav.links.map(({ href, label }) => ({
    name: label,
    href: href.startsWith("#") && pathname !== "/" ? `/${href}` : href,
  }));
  const ctaHref = pathname === "/" ? "#calculator" : "/#calculator";

  return (
    <header className="relative z-30 w-full border-b border-[#0F4C3A]/10 bg-[#F4F5F4]">
      <nav aria-label={t.nav.brand} className="mx-auto flex h-[4.5rem] max-w-[1600px] items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" className="shrink-0 rounded-sm" aria-label="Misbar home">
          <span dir="ltr" className="font-sans text-xl font-bold tracking-[-0.06em] text-[#0F4C3A] sm:text-2xl">
            misbar<span className="text-[#1F7A5E]">.de</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#4A5550] transition-colors hover:text-[#0F4C3A]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden shrink-0 items-center gap-5 lg:flex">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.nav.toggleLabel}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#4A5550] transition-colors hover:text-[#0F4C3A]"
          >
            <Globe aria-hidden="true" className="h-4 w-4" />
            {t.nav.toggle}
          </button>
          <Link
            href={ctaHref}
            className="rounded-full bg-[#0F4C3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1F7A5E]"
          >
            {t.nav.cta}
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.nav.toggleLabel}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#0F4C3A]/15 px-3 py-2 text-xs font-semibold text-[#0F4C3A]"
          >
            <Globe aria-hidden="true" className="h-3.5 w-3.5" />
            {t.nav.toggle}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="grid size-10 place-items-center rounded-full text-[#0F4C3A] hover:bg-[#0F4C3A]/5"
          >
            {isOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {isOpen && (
        <div id="mobile-navigation" className="border-t border-[#0F4C3A]/10 bg-[#F4F5F4] px-5 pb-5 pt-2 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-[#4A5550] hover:bg-[#0F4C3A]/5 hover:text-[#0F4C3A]"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href={ctaHref}
              onClick={() => setIsOpen(false)}
              className="mt-2 rounded-full bg-[#0F4C3A] px-5 py-3 text-center text-sm font-semibold text-white"
            >
              {t.nav.cta}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
