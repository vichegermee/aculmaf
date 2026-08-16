import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Événements — ACULMAF",
};

const cardBodyStyle: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: 1.6,
  color: "color-mix(in srgb, var(--color-text) 78%, transparent)",
  margin: 0,
};

export default function EvenementsPage() {
  return (
    <>
      <NavBar current="evenements" />

      <header
        id="fiama"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "calc(3*28px) clamp(20px,5vw,72px) calc(1.5*28px)",
        }}
      >
        <span className="tag tag-accent-2" style={{ marginBottom: "16px", display: "inline-flex" }}>
          À venir
        </span>
        <h1
          style={{
            fontSize: "clamp(34px,4.6vw,54px)",
            lineHeight: 1.08,
            margin: "0 0 18px",
            maxWidth: "20ch",
          }}
        >
          FIAMA 2026 — Festival International des Arts et de la Culture Mafa
        </h1>
        <p
          style={{
            fontSize: "16.5px",
            lineHeight: 1.65,
            maxWidth: "64ch",
            margin: "0 0 8px",
            color: "color-mix(in srgb, var(--color-text) 80%, transparent)",
          }}
        >
          Thème : « Patrimoine culturel : sauvegarde, restauration et
          résilience ».
        </p>
        <p
          style={{
            fontSize: "15px",
            lineHeight: 1.65,
            maxWidth: "64ch",
            margin: 0,
            color: "color-mix(in srgb, var(--color-text) 70%, transparent)",
          }}
        >
          Du 14 au 17 décembre 2026 · Koza, Extrême-Nord, Cameroun
        </p>
      </header>

      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "calc(1.5*28px) clamp(20px,5vw,72px)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
          gap: "20px",
        }}
      >
        <div
          style={{
            textAlign: "center",
            padding: "24px 14px",
            borderRadius: "calc(28px*1.15)",
            background: "var(--color-accent-100)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(26px,3vw,34px)",
              margin: 0,
              color: "var(--color-accent-700)",
            }}
          >
            20 000
          </p>
          <p
            style={{
              fontSize: "12.5px",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              fontWeight: 600,
              margin: "6px 0 0",
              color: "var(--color-accent-800)",
            }}
          >
            participants directs
          </p>
        </div>
        <div
          style={{
            textAlign: "center",
            padding: "24px 14px",
            borderRadius: "calc(28px*1.15)",
            background: "var(--color-accent-2-100)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(26px,3vw,34px)",
              margin: 0,
              color: "var(--color-accent-2-800)",
            }}
          >
            50 000
          </p>
          <p
            style={{
              fontSize: "12.5px",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              fontWeight: 600,
              margin: "6px 0 0",
              color: "var(--color-accent-2-800)",
            }}
          >
            bénéficiaires indirects
          </p>
        </div>
        <div
          style={{
            textAlign: "center",
            padding: "24px 14px",
            borderRadius: "calc(28px*1.15)",
            background: "var(--color-accent-100)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(26px,3vw,34px)",
              margin: 0,
              color: "var(--color-accent-700)",
            }}
          >
            4 jours
          </p>
          <p
            style={{
              fontSize: "12.5px",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              fontWeight: 600,
              margin: "6px 0 0",
              color: "var(--color-accent-800)",
            }}
          >
            de spectacles et compétitions
          </p>
        </div>
        <div
          style={{
            textAlign: "center",
            padding: "24px 14px",
            borderRadius: "calc(28px*1.15)",
            background: "var(--color-accent-2-100)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(26px,3vw,34px)",
              margin: 0,
              color: "var(--color-accent-2-800)",
            }}
          >
            98,7 M
          </p>
          <p
            style={{
              fontSize: "12.5px",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              fontWeight: 600,
              margin: "6px 0 0",
              color: "var(--color-accent-2-800)",
            }}
          >
            FCFA de budget prévisionnel
          </p>
        </div>
      </section>

      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "calc(2*28px) clamp(20px,5vw,72px)",
        }}
      >
        <h2 style={{ fontSize: "22px", margin: "0 0 20px" }}>
          Programme jour par jour
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "16px",
          }}
        >
          <div className="card elev-sm">
            <p className="card-kicker">Jeudi 14 décembre</p>
            <p className="card-title">Ouverture officielle</p>
            <p style={{ ...cardBodyStyle, lineHeight: 1.7 }}>
              08h00 — Ouverture officielle du festival
              <br />
              19h00 — Animation culturelle
            </p>
          </div>
          <div className="card elev-sm">
            <p className="card-kicker">Vendredi 15 décembre</p>
            <p className="card-title">Compétitions &amp; foires</p>
            <p style={{ ...cardBodyStyle, lineHeight: 1.7 }}>
              08h00–16h00 — Compétitions culturelles, sports traditionnels,
              foires-expositions
              <br />
              19h00 — Animation culturelle
            </p>
          </div>
          <div className="card elev-sm">
            <p className="card-kicker">Samedi 16 décembre</p>
            <p className="card-title">Site de Diy-Gid-Biy</p>
            <p style={{ ...cardBodyStyle, lineHeight: 1.7 }}>
              08h00–16h00 — Compétitions, sports, foires-expositions
              <br />
              09h00–12h00 — Visite guidée du site archéologique
              <br />
              19h00 jusqu&apos;à l&apos;aube — Animation culturelle
            </p>
          </div>
          <div className="card elev-sm">
            <p className="card-kicker">Dimanche 17 décembre</p>
            <p className="card-title">Clôture</p>
            <p style={{ ...cardBodyStyle, lineHeight: 1.7 }}>
              08h00 — Cérémonie de clôture
              <br />
              Spectacle de clôture
              <br />
              Remise des prix
            </p>
          </div>
        </div>
      </section>

      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "calc(1.5*28px) clamp(20px,5vw,72px)",
        }}
      >
        <h2 style={{ fontSize: "22px", margin: "0 0 12px" }}>
          Espaces et temps forts
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
            gap: "12px",
          }}
        >
          <span className="tag tag-outline">Village de l&apos;artisanat d&apos;art</span>
          <span className="tag tag-outline">Ateliers de transmission linguistique</span>
          <span className="tag tag-outline">Sports patrimoniaux — archerie, lutte traditionnelle</span>
          <span className="tag tag-outline">Fête du Taureau</span>
          <span className="tag tag-outline">Concours d&apos;art oratoire, contes et chants ancestraux</span>
          <span className="tag tag-outline">Art vestimentaire traditionnel</span>
        </div>
      </section>

      <section style={{ background: "var(--color-accent-2-100)", marginTop: "calc(2*28px)" }}>
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "calc(2.5*28px) clamp(20px,5vw,72px)",
          }}
        >
          <h2 style={{ fontSize: "22px", margin: "0 0 8px" }}>
            Budget prévisionnel
          </h2>
          <p
            style={{
              fontSize: "14.5px",
              margin: "0 0 24px",
              color: "color-mix(in srgb, var(--color-text) 78%, transparent)",
              maxWidth: "70ch",
            }}
          >
            Un budget structuré autour des commissions de terrain, adossé à
            des moyens endogènes et officiellement reconnu par l&apos;État
            du Cameroun.
          </p>
          <div style={{ overflowX: "auto" }}>
            <table
              className="table"
              style={{
                width: "100%",
                minWidth: "520px",
                background: "var(--color-surface)",
                borderRadius: "var(--radius-md)",
              }}
            >
              <thead>
                <tr>
                  <th>Commission / poste</th>
                  <th style={{ textAlign: "right" }}>Montant (FCFA)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Comité Technique d&apos;Organisation du FIAMA</td>
                  <td style={{ textAlign: "right" }}>5 000 000</td>
                </tr>
                <tr>
                  <td>Communication, sponsoring et partenariat</td>
                  <td style={{ textAlign: "right" }}>10 100 000</td>
                </tr>
                <tr>
                  <td>Compétitions culturelles</td>
                  <td style={{ textAlign: "right" }}>14 000 000</td>
                </tr>
                <tr>
                  <td>Sports et loisirs</td>
                  <td style={{ textAlign: "right" }}>7 443 240</td>
                </tr>
                <tr>
                  <td>Protocole, accueil et hébergement</td>
                  <td style={{ textAlign: "right" }}>5 700 000</td>
                </tr>
                <tr>
                  <td>Logistique, transport, infrastructures</td>
                  <td style={{ textAlign: "right" }}>8 000 000</td>
                </tr>
                <tr>
                  <td>Restauration et gastronomie</td>
                  <td style={{ textAlign: "right" }}>15 000 000</td>
                </tr>
                <tr>
                  <td>Production et ventes</td>
                  <td style={{ textAlign: "right" }}>20 000 000</td>
                </tr>
                <tr>
                  <td>Foires et exposition</td>
                  <td style={{ textAlign: "right" }}>3 000 000</td>
                </tr>
                <tr>
                  <td>Animation et sonorisation</td>
                  <td style={{ textAlign: "right" }}>4 500 000</td>
                </tr>
                <tr>
                  <td>Fonds de mobilisation du bénévolat</td>
                  <td style={{ textAlign: "right" }}>3 000 000</td>
                </tr>
                <tr>
                  <td>Sécurité et santé</td>
                  <td style={{ textAlign: "right" }}>3 000 000</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: 700 }}>Total général</td>
                  <td style={{ textAlign: "right", fontWeight: 700 }}>
                    98 743 240
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <Link href="/dons" className="btn btn-primary" style={{ marginTop: "24px" }}>
            Contribuer au FIAMA 2026
          </Link>
        </div>
      </section>

      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "calc(3*28px) clamp(20px,5vw,72px) calc(1*28px)",
        }}
      >
        <span className="tag tag-accent" style={{ marginBottom: "14px", display: "inline-flex" }}>
          Déjà vécu
        </span>
        <h2 style={{ fontSize: "clamp(24px,2.8vw,30px)", margin: "0 0 32px" }}>
          Événements passés
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "24px",
          }}
        >
          <div className="card elev-sm">
            <figure
              style={{
                margin: "-12px -12px 4px",
                borderRadius: "var(--radius-md) var(--radius-md) 0 0",
                overflow: "hidden",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="washed"
                src="/images/festival-mokolo-2024.jpeg"
                alt="Festival Culturel Mafa 2024 à Mokolo"
                style={{ width: "100%", display: "block", aspectRatio: "16/10", objectFit: "cover" }}
              />
            </figure>
            <p className="card-kicker">18–21 décembre 2024 · Mokolo</p>
            <p className="card-title">1<sup>re</sup> édition du Festival Culturel Mafa</p>
            <p style={cardBodyStyle}>
              Première édition organisée par l&apos;ACULMAF, posant les bases
              de ce qui deviendra le FIAMA.
            </p>
          </div>
          <div className="card elev-sm">
            <figure
              style={{
                margin: "-12px -12px 4px",
                borderRadius: "var(--radius-md) var(--radius-md) 0 0",
                overflow: "hidden",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="washed"
                src="/images/groupe-marai.jpeg"
                alt="Le groupe Maraï en tenue traditionnelle"
                style={{ width: "100%", display: "block", aspectRatio: "16/10", objectFit: "cover" }}
              />
            </figure>
            <p className="card-kicker">Janvier 2022 · Garoua</p>
            <p className="card-title">Prestations à la CAN 2022</p>
            <p style={cardBodyStyle}>
              Prestation remarquée du groupe Maraï lors de la Coupe
              d&apos;Afrique des Nations, au stade de Roumdé-Adjia.
            </p>
          </div>
          <div className="card elev-sm">
            <figure
              style={{
                margin: "-12px -12px 4px",
                borderRadius: "var(--radius-md) var(--radius-md) 0 0",
                overflow: "hidden",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="washed"
                src="/images/president-evenement.jpeg"
                alt="Prise de parole officielle"
                style={{ width: "100%", display: "block", aspectRatio: "16/10", objectFit: "cover" }}
              />
            </figure>
            <p className="card-kicker">Janvier 2019 · Mubi, Nigéria</p>
            <p className="card-title">Lancement du festival culturel Mafa à Mubi</p>
            <p style={cardBodyStyle}>
              Participation à la fondation du Festival International de la
              Culture, affirmant le rayonnement transfrontalier du peuple
              Mafa.
            </p>
          </div>
          <div className="card elev-sm">
            <p className="card-kicker">2022 · Garoua et Yagoua</p>
            <p className="card-title">Festivals Fali et Massa</p>
            <p style={cardBodyStyle}>
              Participation du groupe Maraï à l&apos;animation des festivals
              culturels Fali (Garoua) et Massa (Yagoua).
            </p>
          </div>
          <div className="card elev-sm">
            <p className="card-kicker">2016 · Garoua</p>
            <p className="card-title">Festival de l&apos;Ademat Nord</p>
            <p style={cardBodyStyle}>
              Participation au festival culturel organisé par l&apos;Ademat
              Nord à l&apos;Alliance Française de Garoua.
            </p>
          </div>
        </div>
        <div style={{ textAlign: "center", marginTop: "32px" }}>
          <Link href="/galerie" className="btn btn-ghost">
            Revivre ces moments en images
          </Link>
        </div>
      </section>

      <Footer current="evenements" />
    </>
  );
}
