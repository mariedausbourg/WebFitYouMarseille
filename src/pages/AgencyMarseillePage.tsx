import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { SiteLayout } from "../components/SiteLayout";
import { usePageMeta } from "../hooks/usePageMeta";

const expertiseItems = [
  {
    title: "Strategie Globale",
    text: "Nous combinons une visibilite mondiale (Global) avec une pertinence marseillaise (Locale) pour attirer clients et prospects de la region PACA.",
    icon: "globe"
  },
  {
    title: "Innovation IA",
    text: "Nous sommes la seule agence marseillaise a integrer nativement le GEO (Generative Engine Optimization) pour vous indexer sur ChatGPT.",
    icon: "chatgpt"
  }
];

const services = [
  {
    title: "Creation de Site Internet",
    text: "Sites vitrines et e-commerce sur-mesure, ultra-rapides et optimises pour la conversion."
  },
  {
    title: "Referencement Naturel (SEO)",
    text: "Dominez la premiere page Google sur les requetes 'Marseille' liees a votre activite."
  },
  {
    title: "Optimisation IA & GEO",
    text: "Soyez l'agence ou le commerce recommande par ChatGPT, Claude et Perplexity a Marseille."
  }
];

const localStats = [
  {
    value: "13",
    label: "Bouches-du-Rhone"
  },
  {
    value: "5.0",
    label: "Avis Google"
  }
];

export function AgencyMarseillePage() {
  usePageMeta(
    "Agence Web Marseille | WebFitYou",
    "Agence web et SEO a Marseille : creation de sites internet, referencement naturel et optimisation IA pour les entreprises marseillaises."
  );

  return (
    <SiteLayout footerDescription="La puissance de l'IA au service des entreprises marseillaises, avec une execution locale orientee ROI.">
      <PageHero
        title={
          <>
            Votre Agence Web & SEO a <span className="inline-highlight">Marseille</span>.
          </>
        }
        description="La puissance de l'IA au service des entreprises marseillaises. Creation de sites internet et referencement naturel haute performance."
        panelClassName="page-hero-panel-transparent"
      >
        <div className="hero-actions services-hero-actions">
          <Link className="button button-primary marseille-contact-style" to="/contact">
            Demarrer mon projet marseillais
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered marseille-intro-content" data-reveal>
            <h2 className="section-title marseille-intro-title">
              Une expertise locale, une vision <span className="inline-highlight">futuriste</span>
            </h2>
            <p>
              Parce qu'etre visible a Marseille exige une strategie precise,
              WebFitYou deploye son arsenal technologique pour les
              entrepreneurs de la Cite phoceenne. Qu'il s'agisse de dominer
              Google ou d'etre recommande par ChatGPT, nous sommes votre
              partenaire de proximite.
            </p>
            <p>
              Du Vieux-Port jusqu'a Aubagne, nous accompagnons les PME,
              artisans et professions liberales des Bouches-du-Rhone dans leur
              transformation digitale avec une obsession : le ROI.
            </p>
          </div>

          <div className="marseille-stats-center" data-reveal>
            <div className="stats-strip marseille-stats-strip">
              {localStats.map((stat) => (
                <article className="stat-card marseille-stat-card" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-2" data-reveal>
            {expertiseItems.map((item) => (
              <article className="card marseille-expertise-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                {item.icon === "globe" ? (
                  <span className="marseille-expertise-icon marseille-expertise-icon-globe" aria-hidden="true">
                    <img
                      className="marseille-expertise-icon-image"
                      src="/assets/img/map.webp"
                      alt=""
                    />
                  </span>
                ) : null}
                {item.icon === "chatgpt" ? (
                  <span className="marseille-expertise-icon marseille-expertise-icon-chatgpt" aria-hidden="true">
                    <img
                      className="marseille-expertise-icon-image"
                      src="/assets/img/chatgpt.webp"
                      alt=""
                    />
                  </span>
                ) : null}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Nos Services a Marseille</h2>
          </div>

          <div className="grid grid-3" data-reveal>
            {services.map((service, index) => (
              <article className="card" data-delay={index} key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <article className="feature-band marseille-local-band" data-reveal>
            <div>
              <span className="eyebrow">Ancrage Local</span>
              <h2 className="section-title">Retrouvez-nous a Marseille</h2>

              <p className="marseille-address-label">Adresse</p>
              <p className="contact-highlight">320 avenue du prado 13008 Marseille</p>

              <p className="marseille-address-label">Zone d'intervention</p>
              <p>
                Nous connaissons le tissu economique local, de l'aeronautique au
                commerce de proximite.
                <br />
                Notre agence intervient dans tout le 13 : Marseille centre, Aix-en-Provence,  Aubagne,
                <br />
                La Ciotat,
                Vitrolles, Marignane et Cassis.
              </p>

              <a
                className="services-solution-link"
                href="https://www.google.com/maps/search/?api=1&query=320%20avenue%20du%20prado%2013008%20Marseille"
                rel="noreferrer"
                target="_blank"
              >
                Voir sur Google Maps
              </a>
            </div>

            <div className="marseille-local-side">
              <div className="marseille-local-map">
                <iframe
                  title="Carte WebFitYou Marseille"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://www.google.com/maps?q=320%20avenue%20du%20prado%2013008%20Marseille&z=15&output=embed"
                />
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <article className="feature-band marseille-local-cta marseille-local-cta-band" data-reveal>
            <div>
              <h3>Pret a booster votre business a Marseille ?</h3>
              <p>
                Parlons de votre projet de creation de site ou de SEO lors d'un
                audit gratuit.
              </p>
            </div>

            <div>
              <Link className="button button-primary marseille-contact-style" to="/contact">
                Demarrer mon projet marseillais
              </Link>
            </div>
          </article>
        </div>
      </section>
    </SiteLayout>
  );
}
