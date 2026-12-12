"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { tv } from "tailwind-variants";
import { useFavorites } from "@/context/FavoritesContext";
import { NAV_ITEMS } from "./nav-items";

export const navLink = tv({
  base: "flex items-center gap-2 rounded-lg px-3 py-2 font-medium transition-colors",
  variants: {
    active: {
      true: "bg-orange-100 text-orange-800",
      false: "text-stone-700 hover:bg-stone-100 hover:text-stone-900",
    },
  },
  defaultVariants: { active: false },
});

export const NavLinks = ({ onNavigate }: { onNavigate?: () => void }) => {
  const pathname = usePathname();
  const { favorites } = useFavorites();

  return NAV_ITEMS.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      onClick={onNavigate}
      aria-current={pathname === item.href ? "page" : undefined}
      className={navLink({ active: pathname === item.href })}
    >
      {item.label}
      {item.href === "/favorites" && favorites.length > 0 && (
        <span className="rounded-full bg-orange-600 px-2 text-xs font-semibold text-white">
          {favorites.length}
        </span>
      )}
    </Link>
  ));
};
