export interface NavLink {
  href: string;
  label: string;
}

/** Single source of truth for primary navigation (navbar + footer). */
export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/collection", label: "Handmade Collection" },
  { href: "/how-its-made", label: "How It's Made & DIY" },
  { href: "/story", label: "Our Story & Purity" },
  { href: "/contact", label: "Contact Us" },
];
