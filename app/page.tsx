import Link from "next/link";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "ACULMAF — Association pour la Promotion de la Culture Mafa",
};

export default function HomePage() {
  return (
    <>
      <NavBar current="accueil" />

      <header
        style={{
          position: "relative",
          minHeight: "min(86vh,860px)",
          display: "flex",
          alignItems: "flex-end",
          overflow: "hidden",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-ceremonie.jpeg"
          alt="Cérémonie culturelle Mafa, dignitaires en tenue traditionnelle"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 30%",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, color-mix(in srgb, var(--color-accent-900) 55%, transparent) 0%, color-mix(in srgb, var(--color-accent-900) 78%, transparent) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            color: "var(--color-neutral-100)",
            padding: "calc(4*28px) clamp(20px,5vw,72px) calc(2.5*28px)",
            maxWidth: "1200px",
            margin: "0 auto",
            width: "100%",
            boxSizing: "border-box",
          }}
        >
          <span
            className="tag tag-outline"
            style={{
              borderColor: "var(--color-neutral-100)",
              color: "var(--color-neutral-100)",
              marginBottom: "20px",
              display: "inline-flex",
            }}
          >
            Garoua · Extrême-Nord, Cameroun · depuis 2008
          </span>
          <h1
            style={{
              fontSize: "clamp(44px,7vw,88px)",
              lineHeight: 1.02,
              margin: "0 0 18px",
              letterSpacing: "-0.01em",
            }}
          >
            ACULMAF
          </h1>
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 400,
              fontSize: "clamp(20px,2.4vw,28px)",
              lineHeight: 1.3,
              maxWidth: "20ch",
              margin: "0 0 22px",
              color: "var(--color-accent-100)",
            }}
          >
            Réhabiliter la mémoire, transmettre la fierté du peuple Mafa.
          </p>
          <p
            style={{
              fontSize: "16.5px",
              lineHeight: 1.65,
              maxWidth: "62ch",
              margin: "0 0 32px",
              color: "color-mix(in srgb, var(--color-neutral-100) 92%, transparent)",
            }}
          >
            Depuis 2008, l&apos;Association pour la Promotion de la Culture
            Mafa œuvre à Garoua pour la sauvegarde du patrimoine linguistique,
            architectural et culturel du peuple Mafa — de la réhabilitation de
            son nom face à l&apos;appellation coloniale « Matakam » jusqu&apos;au
            classement de ses sites monumentaux au patrimoine mondial de
            l&apos;UNESCO.
          </p>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <Link href="/a-propos" className="btn btn-primary">
              Découvrir notre histoire
            </Link>
            <Link
              href="/evenements"
              className="btn btn-secondary"
              style={{
                background: "color-mix(in srgb, var(--color-neutral-100) 16%, transparent)",
                color: "var(--color-neutral-100)",
              }}
            >
              Le FIAMA 2026
            </Link>
          </div>
        </div>
      </header>

      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "calc(2.5*28px) clamp(20px,5vw,72px)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
          gap: "24px",
        }}
      >
        <div
          style={{
            textAlign: "center",
            padding: "28px 16px",
            borderRadius: "calc(28px*1.15)",
            background: "var(--color-accent-100)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(32px,4vw,44px)",
              margin: 0,
              color: "var(--color-accent-700)",
            }}
          >
            18 ans
          </p>
          <p
            style={{
              fontSize: "13px",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              fontWeight: 600,
              margin: "8px 0 0",
              color: "var(--color-accent-800)",
            }}
          >
            d&apos;impact et de combat identitaire
          </p>
        </div>
        <div
          style={{
            textAlign: "center",
            padding: "28px 16px",
            borderRadius: "calc(28px*1.15)",
            background: "var(--color-accent-2-100)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(32px,4vw,44px)",
              margin: 0,
              color: "var(--color-accent-2-800)",
            }}
          >
            22
          </p>
          <p
            style={{
              fontSize: "13px",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              fontWeight: 600,
              margin: "8px 0 0",
              color: "var(--color-accent-2-800)",
            }}
          >
            cellules communautaires
          </p>
        </div>
        <div
          style={{
            textAlign: "center",
            padding: "28px 16px",
            borderRadius: "calc(28px*1.15)",
            background: "var(--color-accent-2-100)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(32px,4vw,44px)",
              margin: 0,
              color: "var(--color-accent-2-800)",
            }}
          >
            80
          </p>
          <p
            style={{
              fontSize: "13px",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              fontWeight: 600,
              margin: "8px 0 0",
              color: "var(--color-accent-2-800)",
            }}
          >
            sous-cellules de proximité
          </p>
        </div>
        <div
          style={{
            textAlign: "center",
            padding: "28px 16px",
            borderRadius: "calc(28px*1.15)",
            background: "var(--color-accent-100)",
          }}
        >
          <p
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(28px,3.4vw,38px)",
              margin: 0,
              color: "var(--color-accent-700)",
            }}
          >
            Juillet 2025
          </p>
          <p
            style={{
              fontSize: "13px",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              fontWeight: 600,
              margin: "8px 0 0",
              color: "var(--color-accent-800)",
            }}
          >
            Diy-Gid-Biy classé au patrimoine mondial UNESCO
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
        <span
          className="tag tag-accent-2"
          style={{ marginBottom: "14px", display: "inline-flex" }}
        >
          Notre mission
        </span>
        <h2
          style={{
            fontSize: "clamp(26px,3vw,34px)",
            maxWidth: "18ch",
            margin: "0 0 36px",
          }}
        >
          Trois engagements qui portent chaque action de l&apos;association
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
            gap: "32px",
          }}
        >
          <div style={{ position: "relative", paddingLeft: "30px" }}>
            <span
              style={{
                position: "absolute",
                left: 0,
                top: "6px",
                width: "16px",
                height: "16px",
                borderRadius: "50%",
                background: "var(--color-accent)",
              }}
            />
            <h3 style={{ fontSize: "20px", margin: "0 0 10px" }}>
              Documenter et préserver
            </h3>
            <p
              style={{
                fontSize: "15px",
                lineHeight: 1.6,
                color: "color-mix(in srgb, var(--color-text) 78%, transparent)",
                margin: 0,
              }}
            >
              Sauvegarder le patrimoine linguistique, architectural et
              culturel du peuple Mafa, des terrasses de pierre sèche aux sites
              archéologiques de Diy-Gid-Biy.
            </p>
          </div>
          <div style={{ position: "relative", paddingLeft: "30px" }}>
            <span
              style={{
                position: "absolute",
                left: 0,
                top: "6px",
                width: "16px",
                height: "16px",
                borderRadius: "50%",
                background: "var(--color-accent)",
              }}
            />
            <h3 style={{ fontSize: "20px", margin: "0 0 10px" }}>
              Faire rayonner la culture
            </h3>
            <p
              style={{
                fontSize: "15px",
                lineHeight: 1.6,
                color: "color-mix(in srgb, var(--color-text) 78%, transparent)",
                margin: 0,
              }}
            >
              Faire connaître la richesse de la culture Mafa au grand public,
              à travers le groupe de danse Maraï, les festivals et les
              émissions radiotélévisées.
            </p>
          </div>
          <div style={{ position: "relative", paddingLeft: "30px" }}>
            <span
              style={{
                position: "absolute",
                left: 0,
                top: "6px",
                width: "16px",
                height: "16px",
                borderRadius: "50%",
                background: "var(--color-accent)",
              }}
            />
            <h3 style={{ fontSize: "20px", margin: "0 0 10px" }}>
              Bâtir des partenariats
            </h3>
            <p
              style={{
                fontSize: "15px",
                lineHeight: 1.6,
                color: "color-mix(in srgb, var(--color-text) 78%, transparent)",
                margin: 0,
              }}
            >
              Développer des synergies nationales et internationales,
              notamment avec les ONG culturelles, l&apos;UNESCO et les
              institutions publiques.
            </p>
          </div>
        </div>
      </section>

      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "calc(2.5*28px) clamp(20px,5vw,72px)",
          display: "grid",
          gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)",
          gap: "48px",
          alignItems: "center",
        }}
      >
        <div>
          <span
            className="tag tag-accent"
            style={{ marginBottom: "14px", display: "inline-flex" }}
          >
            Événement phare
          </span>
          <h2 style={{ fontSize: "clamp(26px,3vw,34px)", margin: "0 0 16px" }}>
            FIAMA 2026 : la 2<sup>e</sup> édition du Festival International des
            Arts et de la Culture Mafa
          </h2>
          <p
            style={{
              fontSize: "15.5px",
              lineHeight: 1.65,
              color: "color-mix(in srgb, var(--color-text) 80%, transparent)",
              margin: "0 0 20px",
              maxWidth: "52ch",
            }}
          >
            Du 14 au 17 décembre 2026 à Koza, quatre jours de spectacles, de
            compétitions culturelles et sportives, de visite guidée du site de
            Diy-Gid-Biy et de la Fête du Taureau — pour 20 000 participants
            directs attendus.
          </p>
          <Link href="/evenements" className="btn btn-primary">
            Voir le programme complet
          </Link>
        </div>
        <figure
          style={{
            margin: 0,
            borderRadius: "calc(28px*2)",
            overflow: "hidden",
            boxShadow: "var(--shadow-md)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="washed"
            src="/images/president-evenement.jpeg"
            alt="Le président de l'ACULMAF prenant la parole lors d'un événement culturel"
            style={{
              width: "100%",
              display: "block",
              aspectRatio: "4/3",
              objectFit: "cover",
            }}
          />
        </figure>
      </section>

      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "calc(2.5*28px) clamp(20px,5vw,72px)",
          display: "grid",
          gridTemplateColumns: "minmax(0,5fr) minmax(0,7fr)",
          gap: "48px",
          alignItems: "center",
        }}
      >
        <figure
          style={{
            margin: 0,
            borderRadius: "calc(28px*2)",
            overflow: "hidden",
            boxShadow: "var(--shadow-md)",
            order: 1,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="washed"
            src="/images/sages-mur-pierre.jpeg"
            alt="Sages Mafa devant un mur de pierre sèche traditionnel"
            style={{
              width: "100%",
              display: "block",
              aspectRatio: "3/4",
              objectFit: "cover",
            }}
          />
        </figure>
        <div>
          <span
            className="tag tag-accent-2"
            style={{ marginBottom: "14px", display: "inline-flex" }}
          >
            Notre histoire
          </span>
          <h2 style={{ fontSize: "clamp(26px,3vw,34px)", margin: "0 0 16px" }}>
            Un combat identitaire mené jusqu&apos;à la reconnaissance mondiale
          </h2>
          <p
            style={{
              fontSize: "15.5px",
              lineHeight: 1.65,
              color: "color-mix(in srgb, var(--color-text) 80%, transparent)",
              margin: "0 0 20px",
              maxWidth: "56ch",
            }}
          >
            De la réhabilitation du nom Mafa face au terme colonial «
            Matakam », à la structuration de 22 cellules communautaires,
            jusqu&apos;au classement des sites de Diy-Gid-Biy au patrimoine
            mondial de l&apos;UNESCO en juillet 2025 : dix-huit ans
            d&apos;un même engagement.
          </p>
          <Link href="/a-propos" className="btn btn-secondary">
            Lire le récit complet
          </Link>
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
            fontSize: "clamp(22px,2.4vw,30px)",
            lineHeight: 1.5,
            maxWidth: "34ch",
            margin: 0,
            color: "var(--color-accent-800)",
          }}
        >
          « Réhabiliter l&apos;identité nominale Mafa a constitué le préalable
          indispensable à tout épanouissement collectif. »
        </blockquote>
        <p
          style={{
            fontSize: "15px",
            margin: "20px 0 0",
            color: "color-mix(in srgb, var(--color-text) 70%, transparent)",
          }}
        >
          — Le Président de l&apos;ACULMAF, Officier de l&apos;Ordre du Mérite
          Camerounais
        </p>
      </section>

      <section
        style={{
          background: "var(--color-accent-2-100)",
          margin: "calc(2.5*28px) 0 0",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            padding: "calc(2.5*28px) clamp(20px,5vw,72px)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "24px",
            flexWrap: "wrap",
          }}
        >
          <div>
            <h2 style={{ fontSize: "clamp(22px,2.6vw,28px)", margin: "0 0 10px" }}>
              Soutenez la préservation du patrimoine Mafa
            </h2>
            <p
              style={{
                fontSize: "15px",
                margin: 0,
                color: "color-mix(in srgb, var(--color-text) 80%, transparent)",
                maxWidth: "52ch",
              }}
            >
              Chaque don contribue à la sauvegarde des sites de Diy-Gid-Biy, à
              la transmission de la langue Mafa et à l&apos;organisation du
              FIAMA 2026.
            </p>
          </div>
          <Link href="/dons" className="btn btn-primary">
            Faire un don
          </Link>
        </div>
      </section>

      <Footer current="accueil" />
    </>
  );
}
