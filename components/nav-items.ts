export type PageKey =
  | "accueil"
  | "a-propos"
  | "evenements"
  | "galerie"
  | "dons"
  | "contact";

export const NAV_ITEMS: { key: PageKey; href: string; label: string }[] = [
  { key: "accueil", href: "/", label: "Accueil" },
  { key: "a-propos", href: "/a-propos", label: "À propos" },
  { key: "evenements", href: "/evenements", label: "Événements" },
  { key: "galerie", href: "/galerie", label: "Galerie" },
  { key: "dons", href: "/dons", label: "Dons" },
  { key: "contact", href: "/contact", label: "Contact" },
];
