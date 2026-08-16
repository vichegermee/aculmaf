import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Galerie — ACULMAF",
};

const figureStyle: React.CSSProperties = {
  margin: "0 0 16px",
  breakInside: "avoid",
  borderRadius: "var(--radius-md)",
  overflow: "hidden",
  boxShadow: "var(--shadow-sm)",
};

export default function GaleriePage() {
  return (
    <>
      <NavBar current="galerie" />

      <header
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "calc(3*28px) clamp(20px,5vw,72px) calc(1.5*28px)",
        }}
      >
        <span className="tag tag-accent-2" style={{ marginBottom: "16px", display: "inline-flex" }}>
          En images
        </span>
        <h1
          style={{
            fontSize: "clamp(34px,4.6vw,54px)",
            lineHeight: 1.08,
            margin: "0 0 18px",
            maxWidth: "18ch",
          }}
        >
          La culture Mafa, en photos et en vidéo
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
          Festivals, prestations du groupe de danse Maraï, passages télévisés
          et vie communautaire — un aperçu de dix-huit ans d&apos;engagement
          culturel.
        </p>
      </header>

      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "calc(1*28px) clamp(20px,5vw,72px) calc(2.5*28px)",
        }}
      >
        <h2 style={{ fontSize: "20px", margin: "0 0 20px" }}>
          Passages télévisés
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0,7fr) minmax(0,5fr)",
            gap: "24px",
            alignItems: "stretch",
          }}
        >
          <figure
            style={{
              margin: 0,
              borderRadius: "calc(28px*1.15)",
              overflow: "hidden",
              boxShadow: "var(--shadow-md)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="washed"
              src="/images/interview-crtv.jpeg"
              alt="Interview télévisée d'une délégation de l'ACULMAF lors du FESTIMAFA"
              style={{
                width: "100%",
                height: "100%",
                display: "block",
                objectFit: "cover",
                aspectRatio: "16/10",
              }}
            />
          </figure>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              background: "var(--color-accent-100)",
              borderRadius: "calc(28px*1.15)",
              padding: "28px",
            }}
          >
            <p className="card-kicker" style={{ marginBottom: "8px" }}>Média</p>
            <p style={{ fontFamily: "var(--font-heading)", fontSize: "20px", margin: "0 0 10px" }}>
              La CRTV suit le groupe Maraï
            </p>
            <p
              style={{
                fontSize: "14.5px",
                lineHeight: 1.6,
                margin: 0,
                color: "color-mix(in srgb, var(--color-text) 78%, transparent)",
              }}
            >
              Interviews et reportages accompagnent régulièrement les
              prestations de l&apos;ACULMAF, avec une tranche d&apos;antenne
              dédiée à l&apos;animation en langue Mafa sur la CRTV Nord et
              Extrême-Nord.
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
        <h2 style={{ fontSize: "20px", margin: "0 0 20px" }}>
          Le groupe de danse Maraï
        </h2>
        <div style={{ columns: "3 240px", columnGap: "16px" }}>
          <figure style={figureStyle}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="washed"
              src="/images/groupe-marai.jpeg"
              alt="Le groupe Maraï en tenue traditionnelle, coiffes et parures de danse"
              style={{ width: "100%", display: "block" }}
            />
          </figure>
          <figure style={figureStyle}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="washed"
              src="/images/festival-mokolo-2024.jpeg"
              alt="Prestation du groupe Maraï en cortège"
              style={{ width: "100%", display: "block" }}
            />
          </figure>
          <figure style={figureStyle}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="washed"
              src="/images/president-mokolo-2024.jpeg"
              alt="Le président de l'ACULMAF en tenue traditionnelle Festimafa"
              style={{ width: "100%", display: "block" }}
            />
          </figure>
        </div>
      </section>

      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 clamp(20px,5vw,72px) calc(2.5*28px)",
        }}
      >
        <h2 style={{ fontSize: "20px", margin: "0 0 20px" }}>
          Vie associative et festivals
        </h2>
        <div style={{ columns: "3 240px", columnGap: "16px" }}>
          <figure style={figureStyle}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="washed"
              src="/images/president-evenement.jpeg"
              alt="Prise de parole officielle en tenue traditionnelle Mafa"
              style={{ width: "100%", display: "block" }}
            />
          </figure>
          <figure style={figureStyle}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="washed"
              src="/images/prise-de-parole.jpeg"
              alt="Prise de parole lors d'un événement culturel"
              style={{ width: "100%", display: "block" }}
            />
          </figure>
          <figure style={figureStyle}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="washed"
              src="/images/fete-du-taureau.jpeg"
              alt="Fête du Taureau, temps fort des festivals Mafa"
              style={{ width: "100%", display: "block" }}
            />
          </figure>
          <figure style={figureStyle}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="washed"
              src="/images/hero-ceremonie.jpeg"
              alt="Dignitaires en tenue traditionnelle Festimafa"
              style={{ width: "100%", display: "block" }}
            />
          </figure>
          <figure style={figureStyle}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="washed"
              src="/images/protocole-aine.jpeg"
              alt="Moment de protocole entre un responsable de l'association et une aînée"
              style={{ width: "100%", display: "block" }}
            />
          </figure>
          <figure style={figureStyle}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="washed"
              src="/images/sages-mur-pierre.jpeg"
              alt="Sages Mafa devant un mur de pierre sèche traditionnel"
              style={{ width: "100%", display: "block" }}
            />
          </figure>
          <figure style={figureStyle}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="washed"
              src="/images/portrait-aine.jpeg"
              alt="Portrait d'un aîné, mémoire vivante du patrimoine Mafa"
              style={{ width: "100%", display: "block" }}
            />
          </figure>
        </div>
      </section>

      <Footer current="galerie" />
    </>
  );
}
