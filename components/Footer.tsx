import Link from "next/link";
import { NAV_ITEMS, type PageKey } from "./nav-items";

export default function Footer({ current }: { current: PageKey }) {
  const footerLinks = NAV_ITEMS.filter((item) => item.key !== current).slice(
    0,
    4
  );

  return (
    <footer
      style={{ background: "var(--color-accent-900)", color: "var(--color-neutral-100)" }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "calc(2.5*28px) clamp(20px,5vw,72px) 28px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
          gap: "36px",
        }}
      >
        <div>
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "20px",
              margin: "0 0 12px",
            }}
          >
            ACULMAF
          </p>
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.6,
              color: "color-mix(in srgb, var(--color-neutral-100) 75%, transparent)",
              maxWidth: "32ch",
              margin: 0,
            }}
          >
            Association pour la Promotion de la Culture Mafa — Garoua,
            Cameroun. Depuis 2008.
          </p>
        </div>
        <div>
          <p
            style={{
              fontSize: "13px",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              fontWeight: 600,
              margin: "0 0 14px",
              color: "var(--color-accent-2-200)",
            }}
          >
            Navigation
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {footerLinks.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                style={{ color: "var(--color-neutral-100)", fontSize: "14px" }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p
            style={{
              fontSize: "13px",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              fontWeight: 600,
              margin: "0 0 14px",
              color: "var(--color-accent-2-200)",
            }}
          >
            Contact
          </p>
          <p
            style={{
              fontSize: "14px",
              lineHeight: 1.8,
              margin: 0,
              color: "color-mix(in srgb, var(--color-neutral-100) 88%, transparent)",
            }}
          >
            Garoua, Cameroun
            <br />
            +237 77 87 82 86
            <br />
            viche.germee@gmail.com
          </p>
        </div>
      </div>
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "20px clamp(20px,5vw,72px)",
          borderTop:
            "1px solid color-mix(in srgb, var(--color-neutral-100) 18%, transparent)",
          fontSize: "12.5px",
          color: "color-mix(in srgb, var(--color-neutral-100) 65%, transparent)",
        }}
      >
        © 2026 ACULMAF. Tous droits réservés.
      </div>
    </footer>
  );
}
