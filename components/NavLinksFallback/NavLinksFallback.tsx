import Link from "next/link";
import { navLink } from "@/components/NavLinks/NavLinks";
import { NAV_ITEMS } from "@/components/NavLinks/nav-items";

// NavLinks reads the URL, which waits behind a Suspense boundary on /recipe/[id];
// these plain links stay visible meanwhile.
export const NavLinksFallback = () =>
  NAV_ITEMS.map((item) => (
    <Link key={item.href} href={item.href} className={navLink()}>
      {item.label}
    </Link>
  ));
