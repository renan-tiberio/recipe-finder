"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useState } from "react";
import { tv } from "tailwind-variants";
import { NavLinks } from "@/components/NavLinks/NavLinks";
import { NavLinksFallback } from "@/components/NavLinksFallback/NavLinksFallback";

const mobileMenu = tv({
  base: "flex-col gap-1 border-t border-stone-200 px-4 py-3 sm:hidden",
  variants: {
    open: { true: "flex", false: "hidden" },
  },
});

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between px-4 py-3">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-stone-900">
            <Image src="/assets/logo.svg" alt="" width={32} height={32} priority />
            Recipe Finder
          </Link>

          <div className="hidden gap-1 sm:flex">
            <Suspense fallback={<NavLinksFallback />}>
              <NavLinks />
            </Suspense>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            className="rounded-lg border border-stone-300 px-3 py-2 text-sm font-medium text-stone-700 sm:hidden"
          >
            {isMenuOpen ? "Close" : "Menu"}
          </button>
        </div>

        <div id="mobile-menu" className={mobileMenu({ open: isMenuOpen })}>
          <Suspense fallback={<NavLinksFallback />}>
            <NavLinks onNavigate={() => setIsMenuOpen(false)} />
          </Suspense>
        </div>
      </nav>
    </header>
  );
};
