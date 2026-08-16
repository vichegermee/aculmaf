import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import DonForm from "@/components/DonForm";

export const metadata = {
  title: "Dons — ACULMAF",
};

export default function DonsPage() {
  return (
    <>
      <NavBar current="dons" />

      <header
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "calc(3*28px) clamp(20px,5vw,72px) calc(1.5*28px)",
        }}
      >
        <span className="tag tag-accent-2" style={{ marginBottom: "16px", display: "inline-flex" }}>
          Nous soutenir
        </span>
        <h1
          style={{
            fontSize: "clamp(34px,4.6vw,54px)",
            lineHeight: 1.08,
            margin: "0 0 18px",
            maxWidth: "18ch",
          }}
        >
          Votre don préserve un patrimoine mondial
        </h1>
        <p
          style={{
            fontSize: "16.5px",
            lineHeight: 1.65,
            maxWidth: "64ch",
            margin: 0,
            color: "color-mix(in srgb, var(--color-text) 80%, transparent)",
          }}
        >
          Depuis 2008, l&apos;ACULMAF avance avec des moyens presque
          exclusivement endogènes. Chaque contribution accélère la
          sauvegarde des sites de Diy-Gid-Biy, la transmission de la langue
          Mafa aux jeunes générations et l&apos;organisation du FIAMA 2026.
        </p>
      </header>

      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "calc(1*28px) clamp(20px,5vw,72px) calc(2.5*28px)",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
            gap: "20px",
          }}
        >
          <div className="card elev-sm">
            <p className="card-kicker">Pourquoi donner</p>
            <p className="card-title">Un patrimoine reconnu par l&apos;UNESCO</p>
            <p
              style={{
                fontSize: "14px",
                lineHeight: 1.6,
                color: "color-mix(in srgb, var(--color-text) 78%, transparent)",
                margin: 0,
              }}
            >
              Les sites de Diy-Gid-Biy sont inscrits au patrimoine mondial
              depuis juillet 2025 — leur préservation demande un entretien
              constant.
            </p>
          </div>
          <div className="card elev-sm">
            <p className="card-kicker">Pourquoi donner</p>
            <p className="card-title">Une transmission vivante</p>
            <p
              style={{
                fontSize: "14px",
                lineHeight: 1.6,
                color: "color-mix(in srgb, var(--color-text) 78%, transparent)",
                margin: 0,
              }}
            >
              La langue Mafa s&apos;enseigne déjà dans dix écoles du
              Mayo-Tsanaga ; votre don ouvre des cours en ligne pour la
              diaspora.
            </p>
          </div>
          <div className="card elev-sm">
            <p className="card-kicker">Pourquoi donner</p>
            <p className="card-title">Un festival ancré dans son terroir</p>
            <p
              style={{
                fontSize: "14px",
                lineHeight: 1.6,
                color: "color-mix(in srgb, var(--color-text) 78%, transparent)",
                margin: 0,
              }}
            >
              Le FIAMA 2026 professionnalise les artisans locaux et fait
              vivre l&apos;économie de Koza pendant quatre jours.
            </p>
          </div>
        </div>
      </section>

      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 clamp(20px,5vw,72px) calc(2.5*28px)",
        }}
      >
        <div
          style={{
            background: "var(--color-surface)",
            borderRadius: "calc(28px*1.15)",
            padding: "clamp(28px,4vw,44px)",
            boxShadow: "var(--shadow-md)",
          }}
        >
          <span className="tag tag-accent" style={{ marginBottom: "14px", display: "inline-flex" }}>
            Paiement mobile
          </span>
          <h2 style={{ fontSize: "clamp(24px,2.8vw,30px)", margin: "0 0 10px" }}>
            Faire un don en ligne
          </h2>
          <p
            style={{
              fontSize: "15px",
              lineHeight: 1.65,
              margin: "0 0 28px",
              color: "color-mix(in srgb, var(--color-text) 78%, transparent)",
              maxWidth: "60ch",
            }}
          >
            Par Orange Money ou MTN Mobile Money. Vous recevrez une
            notification de confirmation sur votre téléphone, à valider avec
            votre code habituel — sans quitter cette page.
          </p>

          <DonForm />
        </div>
      </section>

      <section style={{ background: "var(--color-accent-2-100)" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "calc(2.5*28px) clamp(20px,5vw,72px)",
            display: "grid",
            gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)",
            gap: "40px",
          }}
        >
          <div>
            <h2 style={{ fontSize: "22px", margin: "0 0 16px" }}>
              Faire un virement
            </h2>
            <div
              style={{
                background: "var(--color-surface)",
                borderRadius: "var(--radius-md)",
                padding: "24px",
                display: "grid",
                gap: "10px",
              }}
            >
              <p
                style={{
                  margin: 0,
                  fontSize: "14px",
                  color: "color-mix(in srgb, var(--color-text) 65%, transparent)",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Banque
              </p>
              <p style={{ margin: "0 0 8px", fontSize: "16px", fontWeight: 600 }}>
                Afriland First Bank — agence de Garoua
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: "14px",
                  color: "color-mix(in srgb, var(--color-text) 65%, transparent)",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Titulaire
              </p>
              <p style={{ margin: "0 0 8px", fontSize: "16px", fontWeight: 600 }}>
                ACULMAF
              </p>
              <p
                style={{
                  fontSize: "13.5px",
                  lineHeight: 1.6,
                  margin: "8px 0 0",
                  color: "color-mix(in srgb, var(--color-text) 72%, transparent)",
                }}
              >
                Le RIB complet est communiqué sur simple demande, par
                téléphone, e-mail ou via le formulaire de contact.
              </p>
            </div>
          </div>
          <div>
            <h2 style={{ fontSize: "22px", margin: "0 0 16px" }}>
              Nous contacter pour organiser un don
            </h2>
            <p
              style={{
                fontSize: "15px",
                lineHeight: 1.65,
                margin: "0 0 20px",
                color: "color-mix(in srgb, var(--color-text) 80%, transparent)",
              }}
            >
              Don en nature, mécénat d&apos;entreprise, partenariat autour du
              FIAMA 2026 : parlons-en directement pour trouver la formule la
              plus adaptée.
            </p>
            <Link href="/contact" className="btn btn-primary btn-block">
              Contacter l&apos;ACULMAF
            </Link>
          </div>
        </div>
      </section>

      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "calc(2.5*28px) clamp(20px,5vw,72px)",
        }}
      >
        <blockquote
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 400,
            fontSize: "clamp(20px,2.2vw,26px)",
            lineHeight: 1.5,
            maxWidth: "40ch",
            margin: 0,
            color: "var(--color-accent-800)",
          }}
        >
          « Soutenir le FIAMA, c&apos;est s&apos;associer à un modèle de
          résilience culturelle unique, officiellement reconnu par
          l&apos;État du Cameroun. »
        </blockquote>
        <p
          style={{
            fontSize: "15px",
            margin: "20px 0 0",
            color: "color-mix(in srgb, var(--color-text) 70%, transparent)",
          }}
        >
          — Note conceptuelle du FIAMA 2026
        </p>
      </section>

      <Footer current="dons" />
    </>
  );
}
