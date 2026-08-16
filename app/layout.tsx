import type { Metadata } from "next";
import "../styles/organic.css";

export const metadata: Metadata = {
  title: "ACULMAF — Association pour la Promotion de la Culture Mafa",
  description:
    "Association pour la Promotion de la Culture Mafa — Garoua, Cameroun. Depuis 2008.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
