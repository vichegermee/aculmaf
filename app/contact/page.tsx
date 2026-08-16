import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact — ACULMAF",
};

export default function ContactPage() {
  return (
    <>
      <NavBar current="contact" />

      <header
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "calc(3*28px) clamp(20px,5vw,72px) calc(1.5*28px)",
        }}
      >
        <span className="tag tag-accent-2" style={{ marginBottom: "16px", display: "inline-flex" }}>
          Restons en contact
        </span>
        <h1
          style={{
            fontSize: "clamp(34px,4.6vw,54px)",
            lineHeight: 1.08,
            margin: "0 0 18px",
            maxWidth: "16ch",
          }}
        >
          Parlons de la culture Mafa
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
          Question, partenariat, don ou simple message de soutien :
          l&apos;équipe de l&apos;ACULMAF vous répond.
        </p>
      </header>

      <section
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "calc(1*28px) clamp(20px,5vw,72px) calc(3*28px)",
          display: "grid",
          gridTemplateColumns: "minmax(0,5fr) minmax(0,7fr)",
          gap: "48px",
        }}
      >
        <div>
          <div style={{ display: "grid", gap: "20px" }}>
            <div className="card elev-sm">
              <p className="card-kicker">Adresse</p>
              <p className="card-title" style={{ margin: 0 }}>
                Garoua, Cameroun
              </p>
            </div>
            <div className="card elev-sm">
              <p className="card-kicker">Téléphone</p>
              <p className="card-title" style={{ margin: 0 }}>
                <a
                  href="tel:+23777878286"
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  +237 77 87 82 86
                </a>
              </p>
            </div>
            <div className="card elev-sm">
              <p className="card-kicker">E-mail</p>
              <p className="card-title" style={{ margin: 0 }}>
                <a
                  href="mailto:viche.germee@gmail.com"
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  viche.germee@gmail.com
                </a>
              </p>
            </div>
            <div className="card elev-sm">
              <p className="card-kicker">Fondation</p>
              <p className="card-title" style={{ margin: 0 }}>
                ACULMAF — depuis 2008
              </p>
            </div>
          </div>
        </div>

        <div>
          <ContactForm />
        </div>
      </section>

      <Footer current="contact" />
    </>
  );
}
