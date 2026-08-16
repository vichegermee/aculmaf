import Link from "next/link";
import { NAV_ITEMS, type PageKey } from "./nav-items";

export default function NavBar({ current }: { current: PageKey }) {
  return (
    <>
      <nav
        className="nav"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "var(--color-bg)",
          boxShadow: "var(--shadow-sm)",
          padding: "16px clamp(20px,5vw,64px)",
          rowGap: "8px",
        }}
      >
        <span className="nav-brand">ACULMAF</span>
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            aria-current={current === item.key ? "page" : undefined}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <div
        style={{
          background: "var(--color-accent-100)",
          color: "var(--color-accent-800)",
          padding: "10px clamp(20px,5vw,64px)",
          display: "flex",
          gap: "12px",
          alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
          fontSize: "13px",
          textAlign: "center",
        }}
      >
        <span className="tag tag-accent">FIAMA 2026</span>
        <span>
          2<sup>e</sup> édition du Festival International des Arts et de la
          Culture Mafa — du 14 au 17 décembre 2026 à Koza
        </span>
        {current !== "evenements" && (
          <Link
            href="/evenements"
            style={{ color: "var(--color-accent-800)", fontWeight: 600 }}
          >
            Voir le programme →
          </Link>
        )}
      </div>
    </>
  );
}
