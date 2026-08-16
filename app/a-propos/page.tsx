import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "À propos — ACULMAF",
};

const timelineTextStyle: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: 1.65,
  color: "color-mix(in srgb, var(--color-text) 80%, transparent)",
  maxWidth: "60ch",
};

const timelineDotStyle: React.CSSProperties = {
  position: "absolute",
  left: 0,
  top: "4px",
  width: "16px",
  height: "16px",
  borderRadius: "50%",
  background: "var(--color-accent)",
  boxShadow: "0 0 0 4px var(--color-accent-100)",
};

const timelineDot2Style: React.CSSProperties = {
  ...timelineDotStyle,
  background: "var(--color-accent-2-700)",
  boxShadow: "0 0 0 4px var(--color-accent-2-100)",
};

export default function AProposPage() {
  return (
    <>
      <NavBar current="a-propos" />

      <header
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "calc(3*28px) clamp(20px,5vw,72px) calc(1.5*28px)",
        }}
      >
        <span
          className="tag tag-accent-2"
          style={{ marginBottom: "16px", display: "inline-flex" }}
        >
          Notre histoire
        </span>
        <h1
          style={{
            fontSize: "clamp(34px,4.6vw,54px)",
            lineHeight: 1.08,
            margin: "0 0 18px",
            maxWidth: "16ch",
          }}
        >
          Un combat identitaire, une reconnaissance mondiale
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
          Créée en 2008 et basée à Garoua, l&apos;ACULMAF s&apos;est dédiée
          pendant près de deux décennies, et en dépit de ressources
          financières initiales quasi inexistantes, à la reconquête
          identitaire et à la sauvegarde du patrimoine linguistique,
          architectural et culturel du peuple Mafa au Cameroun.
        </p>
      </header>

      <section
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "calc(1.5*28px) clamp(20px,5vw,72px) calc(3*28px)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "calc(clamp(20px,5vw,72px) + 7px)",
            top: 0,
            bottom: "60px",
            width: "2px",
            background: "var(--color-accent-200)",
          }}
        />

        <div style={{ position: "relative", paddingLeft: "44px", marginBottom: "44px" }}>
          <span style={timelineDotStyle} />
          <span className="tag tag-accent" style={{ marginBottom: "10px", display: "inline-flex" }}>
            2008
          </span>
          <h2 style={{ fontSize: "22px", margin: "0 0 10px" }}>
            La naissance de l&apos;ACULMAF
          </h2>
          <p style={{ ...timelineTextStyle, margin: 0 }}>
            L&apos;Association pour la Promotion de la Culture Mafa est
            fondée à Garoua. Face à des ressources financières quasi
            inexistantes, elle choisit une priorité stratégique : la
            restauration de la dignité humaine et la réhabilitation nominale
            du peuple Mafa doivent précéder les festivités grand public.
          </p>
        </div>

        <div style={{ position: "relative", paddingLeft: "44px", marginBottom: "44px" }}>
          <span style={timelineDotStyle} />
          <span className="tag tag-accent" style={{ marginBottom: "10px", display: "inline-flex" }}>
            Le combat pour le nom
          </span>
          <h2 style={{ fontSize: "22px", margin: "0 0 10px" }}>
            Réhabiliter le nom Mafa face à « Matakam »
          </h2>
          <p style={{ ...timelineTextStyle, margin: "0 0 14px" }}>
            L&apos;association mène un travail de déconstruction acharné
            contre le terme colonial et péjoratif de « Matakam », attribué au
            XIX<sup>e</sup> siècle. Cet exonyme toxique a longuement alimenté
            des dynamiques d&apos;exclusion et des complexes culturels :
            réhabiliter l&apos;identité nominale Mafa constitue le préalable
            indispensable à tout épanouissement collectif.
          </p>
          <p style={{ ...timelineTextStyle, margin: 0 }}>
            Ce combat se poursuit aujourd&apos;hui : l&apos;ACULMAF a engagé
            une lettre de plaidoyer adressée au Président de la République
            pour solliciter le changement des noms des cantons de «
            Matakam-Sud » (Mokolo) et « Matakam-Nord » (Koza).
          </p>
        </div>

        <div style={{ position: "relative", paddingLeft: "44px", marginBottom: "44px" }}>
          <span style={timelineDotStyle} />
          <span className="tag tag-accent" style={{ marginBottom: "10px", display: "inline-flex" }}>
            Structuration
          </span>
          <h2 style={{ fontSize: "22px", margin: "0 0 10px" }}>
            22 cellules, 80 sous-cellules et la naissance du groupe Maraï
          </h2>
          <p style={{ ...timelineTextStyle, margin: 0 }}>
            L&apos;association structure solidement son tissu communautaire
            grâce à la création de 22 cellules et 80 sous-cellules de
            proximité. Elle met en place le groupe de danse patrimoniale
            Maraï, véritable vitrine de l&apos;animation culturelle dans les
            régions du Nord et de l&apos;Extrême-Nord.
          </p>
        </div>

        <div style={{ position: "relative", paddingLeft: "44px", marginBottom: "44px" }}>
          <span style={timelineDotStyle} />
          <span className="tag tag-accent" style={{ marginBottom: "10px", display: "inline-flex" }}>
            Janvier 2019 · Mubi, Nigéria
          </span>
          <h2 style={{ fontSize: "22px", margin: "0 0 10px" }}>
            Un rayonnement transfrontalier
          </h2>
          <p style={{ ...timelineTextStyle, margin: 0 }}>
            L&apos;ACULMAF participe activement à la fondation du Festival
            International de la Culture à Mubi, au Nigéria — affirmant
            l&apos;unité du peuple Mafa au-delà de la frontière
            camerouno-nigériane.
          </p>
        </div>

        <div style={{ position: "relative", paddingLeft: "44px", marginBottom: "44px" }}>
          <span style={timelineDotStyle} />
          <span className="tag tag-accent" style={{ marginBottom: "10px", display: "inline-flex" }}>
            2022 · 2024
          </span>
          <h2 style={{ fontSize: "22px", margin: "0 0 10px" }}>
            Sur les grandes scènes nationales
          </h2>
          <p style={{ ...timelineTextStyle, margin: 0 }}>
            Le groupe Maraï se produit lors de la Coupe d&apos;Afrique des
            Nations 2022 au stade de Roumdé-Adjia à Garoua, ainsi
            qu&apos;aux festivals culturels Fali (Garoua) et Massa (Yagoua).
            En décembre 2024, l&apos;ACULMAF organise à Mokolo la
            1<sup>re</sup> édition du Festival Culturel Mafa.
          </p>
        </div>

        <div style={{ position: "relative", paddingLeft: "44px", marginBottom: "44px" }}>
          <span style={timelineDot2Style} />
          <span className="tag tag-accent-2" style={{ marginBottom: "10px", display: "inline-flex" }}>
            Juillet 2025 · Aboutissement majeur
          </span>
          <h2 style={{ fontSize: "22px", margin: "0 0 10px" }}>
            Diy-Gid-Biy classé au patrimoine mondial de l&apos;UNESCO
          </h2>
          <p style={{ ...timelineTextStyle, margin: "0 0 14px" }}>
            L&apos;ACULMAF joue un rôle de premier plan dans la documentation
            et le montage technique du dossier des sites archéologiques de
            Diy-Gid-Biy, aboutissant à leur inscription au patrimoine mondial
            de l&apos;UNESCO.
          </p>
          <p style={{ ...timelineTextStyle, margin: 0 }}>
            Malgré des controverses scientifiques visant à spolier les Mafa
            de leur propre héritage, l&apos;association défend avec force
            l&apos;évidence historique : ces structures monumentales sont
            l&apos;œuvre du peuple Mafa, maîtres architectes de la pierre
            sèche et humide, comme en témoigne leur génie séculaire dans la
            construction des terrasses agricoles de montagne.
          </p>
        </div>

        <div style={{ position: "relative", paddingLeft: "44px" }}>
          <span style={timelineDot2Style} />
          <span className="tag tag-accent-2" style={{ marginBottom: "10px", display: "inline-flex" }}>
            Reconnaissance nationale
          </span>
          <h2 style={{ fontSize: "22px", margin: "0 0 10px" }}>
            Le Président de l&apos;ACULMAF, Officier de l&apos;Ordre du
            Mérite Camerounais
          </h2>
          <p style={{ ...timelineTextStyle, margin: 0 }}>
            En hommage à ce combat historique pour la réhabilitation du
            paysage culturel Mafa et pour sa contribution au rayonnement du
            Cameroun, le Président de l&apos;ACULMAF est élevé au grade
            d&apos;Officier de l&apos;Ordre du Mérite Camerounais.
          </p>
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
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="washed"
              src="/images/president-mokolo-2024.jpeg"
              alt="Le président de l'ACULMAF défilant en tenue traditionnelle lors du Festival Culturel Mafa 2024 à Mokolo"
              style={{
                width: "100%",
                display: "block",
                aspectRatio: "4/5",
                objectFit: "cover",
              }}
            />
          </figure>
          <div>
            <span
              className="tag tag-accent-2"
              style={{ marginBottom: "14px", display: "inline-flex" }}
            >
              Gouvernance
            </span>
            <h2 style={{ fontSize: "clamp(24px,2.8vw,30px)", margin: "0 0 16px" }}>
              Deux instances au service du peuple Mafa
            </h2>
            <p
              style={{
                fontSize: "15px",
                lineHeight: 1.65,
                margin: "0 0 16px",
                color: "color-mix(in srgb, var(--color-text) 80%, transparent)",
              }}
            >
              <strong>L&apos;Assemblée Générale</strong>, composée de
              l&apos;ensemble des membres adhérents, constitue l&apos;organe
              suprême de l&apos;association.
            </p>
            <p
              style={{
                fontSize: "15px",
                lineHeight: 1.65,
                margin: "0 0 16px",
                color: "color-mix(in srgb, var(--color-text) 80%, transparent)",
              }}
            >
              <strong>Le Bureau Exécutif</strong>, élu pour un mandat de 2
              ans renouvelable deux fois, réunit un président, deux
              vice-présidents, un secrétariat général, une trésorerie, des
              commissaires aux comptes, des censeurs, un médecin, des
              conseillers, des juristes, des chefs traditionnels de
              1<sup>er</sup>, 2<sup>e</sup> et 3<sup>e</sup> degrés, deux
              interprètes et des femmes et des hommes de bonne volonté.
            </p>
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
        <span
          className="tag tag-accent"
          style={{ marginBottom: "14px", display: "inline-flex" }}
        >
          Au quotidien
        </span>
        <h2
          style={{
            fontSize: "clamp(24px,2.8vw,30px)",
            margin: "0 0 32px",
            maxWidth: "24ch",
          }}
        >
          Quatre familles d&apos;activités portées par l&apos;association
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
            gap: "20px",
          }}
        >
          <div className="card elev-sm">
            <p className="card-kicker">Événementiel</p>
            <p className="card-title">Festivals, foires et débats</p>
            <p
              style={{
                fontSize: "14px",
                lineHeight: 1.6,
                color: "color-mix(in srgb, var(--color-text) 78%, transparent)",
                margin: 0,
              }}
            >
              Organisation de festivals culturels, expositions, foires,
              tables rondes et émissions radiotélévisées.
            </p>
          </div>
          <div className="card elev-sm">
            <p className="card-kicker">Éducation</p>
            <p className="card-title">La langue Mafa à l&apos;école</p>
            <p
              style={{
                fontSize: "14px",
                lineHeight: 1.6,
                color: "color-mix(in srgb, var(--color-text) 78%, transparent)",
                margin: 0,
              }}
            >
              Enseignement de la langue Mafa dans dix écoles primaires et
              secondaires du département du Mayo-Tsanaga.
            </p>
          </div>
          <div className="card elev-sm">
            <p className="card-kicker">Animation</p>
            <p className="card-title">Le groupe Maraï</p>
            <p
              style={{
                fontSize: "14px",
                lineHeight: 1.6,
                color: "color-mix(in srgb, var(--color-text) 78%, transparent)",
                margin: 0,
              }}
            >
              Promotion artistique à travers les prestations du groupe de
              danse traditionnelle Maraï.
            </p>
          </div>
          <div className="card elev-sm">
            <p className="card-kicker">Réseautage</p>
            <p className="card-title">Des partenariats à toutes les échelles</p>
            <p
              style={{
                fontSize: "14px",
                lineHeight: 1.6,
                color: "color-mix(in srgb, var(--color-text) 78%, transparent)",
                margin: 0,
              }}
            >
              Synergies avec des acteurs culturels locaux, nationaux et
              internationaux — UNESCO, IFC, ambassades.
            </p>
          </div>
        </div>
      </section>

      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "0 clamp(20px,5vw,72px) calc(3*28px)",
        }}
      >
        <span
          className="tag tag-accent-2"
          style={{ marginBottom: "14px", display: "inline-flex" }}
        >
          Cap sur 2026
        </span>
        <h2
          style={{
            fontSize: "clamp(24px,2.8vw,30px)",
            margin: "0 0 16px",
            maxWidth: "26ch",
          }}
        >
          Ce que prépare l&apos;ACULMAF
        </h2>
        <ul
          style={{
            margin: 0,
            padding: 0,
            listStyle: "none",
            display: "grid",
            gap: "12px",
            maxWidth: "70ch",
          }}
        >
          <li
            style={{
              display: "flex",
              gap: "12px",
              fontSize: "15px",
              lineHeight: 1.6,
              color: "color-mix(in srgb, var(--color-text) 82%, transparent)",
            }}
          >
            <span style={{ color: "var(--color-accent)", flex: "none" }}>—</span>
            Organisation de la 2<sup>e</sup> édition du FIAMA, à Koza en
            décembre 2026.
          </li>
          <li
            style={{
              display: "flex",
              gap: "12px",
              fontSize: "15px",
              lineHeight: 1.6,
              color: "color-mix(in srgb, var(--color-text) 82%, transparent)",
            }}
          >
            <span style={{ color: "var(--color-accent)", flex: "none" }}>—</span>
            Suivi des cellules et sous-cellules dans les localités riveraines
            des sites de Diy-Gid-Biy.
          </li>
          <li
            style={{
              display: "flex",
              gap: "12px",
              fontSize: "15px",
              lineHeight: 1.6,
              color: "color-mix(in srgb, var(--color-text) 82%, transparent)",
            }}
          >
            <span style={{ color: "var(--color-accent)", flex: "none" }}>—</span>
            Montage de dossiers de financement extérieur auprès de
            l&apos;UNESCO, de l&apos;IFC et des ambassades.
          </li>
          <li
            style={{
              display: "flex",
              gap: "12px",
              fontSize: "15px",
              lineHeight: 1.6,
              color: "color-mix(in srgb, var(--color-text) 82%, transparent)",
            }}
          >
            <span style={{ color: "var(--color-accent)", flex: "none" }}>—</span>
            Cours de langue Mafa en ligne, adaptés aux débutants et à la
            diaspora.
          </li>
        </ul>
      </section>

      <Footer current="a-propos" />
    </>
  );
}
