import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { SiteLayout } from "../components/SiteLayout";
import { usePageMeta } from "../hooks/usePageMeta";

const values = [
  {
    title: "Excellence",
    text: "Nous visons l'excellence dans chaque projet, avec une attention constante aux details."
  },
  {
    title: "Accompagnement Humain",
    text: "Au-dela de la technologie, nous privilegions l'ecoute et l'accompagnement personnalise."
  },
  {
    title: "Innovation",
    text: "Nous integrons les dernieres technologies pour vous donner un avantage concurrentiel."
  },
  {
    title: "Transparence",
    text: "Prix clairs, processus transparents, aucune mauvaise surprise."
  }
];

const technologies = [
  "TypeScript",
  "Next.js",
  "Tailwind",
  "Figma",
  "Adobe",
  "AWS",
  "Claude",
  "ChatGPT",
  "Gemini",
  "Grok",
  "DeepSeek",
  "Cursor",
  "Meta",
  "Shopify",
  "Midjourney"
];

const founderSkills = ["Strategie", "SEO", "IA", "Design", "Developpement"];

const keyStats = [
  { value: "500+", label: "Sites crees", detail: "Depuis notre creation" },
  { value: "100%", label: "Clients satisfaits", detail: "Taux de satisfaction" },
  { value: "3 ans", label: "Experience", detail: "En IA & automatisation" },
  { value: "7j", label: "Livraison moyenne", detail: "Rapidité garantie" }
];

export function AgencyAboutPage() {
  usePageMeta(
    "A propos | WebFitYou Marseille",
    "Decouvrez la mission, les valeurs et l'equipe de WebFitYou, agence web specialisee SEO, GEO et intelligence artificielle."
  );

  return (
    <SiteLayout footerDescription="Une agence digitale nouvelle generation qui combine intelligence artificielle et accompagnement humain.">
      <PageHero
        title={
          <>
            A Propos de <span className="inline-highlight">WebFitYou</span>
          </>
        }
        description="Nous sommes une agence digitale nouvelle generation qui revolutionne la creation de sites web en combinant intelligence artificielle et accompagnement humain personnalise."
        panelClassName="page-hero-panel-transparent"
      >
        <div className="hero-actions services-hero-actions">
          <Link className="button button-secondary" to="/agence/marseille">
            Votre Agence a Marseille
          </Link>
        </div>
      </PageHero>

      <section className="section agency-about-intro-section">
        <div className="container">
          <article className="feature-band agency-about-intro" data-reveal>
            <div className="agency-about-copy">
              <h2 className="section-title">
                "Chez WebFitYou, nous pensons que chaque entrepreneur doit pouvoir
                <span className="inline-highlight"> briller en ligne</span>, sans
                complications techniques ni budgets d'agence hors de prix."
              </h2>
              <p className="agency-about-signature">
                Equipe WebFitYou - Agence web specialisee SEO, GEO et
                intelligence artificielle
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Nos Valeurs</h2>
            <p>Les principes qui guident chacune de nos actions</p>
          </div>

          <div className="grid grid-4 agency-values-grid">
            {values.map((value, index) => (
              <article className="card" data-reveal data-delay={index} key={value.title}>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Notre Equipe</h2>
            <p>Des experts passionnes au service de votre reussite</p>
          </div>

          <div className="grid grid-2 agency-team-grid">
            <article className="card agency-founder-card" data-reveal>
              <p className="agency-founder-lead">Jordan Chekroun - Fondateur & CEO WebFitYou</p>
              <h3>Jordan Chekroun</h3>
              <p className="agency-founder-role">Fondateur & CEO</p>
              <p>
                Experience variee dans le marketing digital. Passionne par
                l'innovation et l'entrepreneuriat. Expert en developpement web
                et IA. Createur des automatisations qui font la difference.
                Designer UX/UI avec 10 ans d'experience. Je donne vie a vos
                idees avec creativite.
              </p>

              <div className="agency-skill-pills">
                {founderSkills.map((skill) => (
                  <span className="services-tech-pill" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </article>

            <article className="card agency-recruit-card" data-reveal data-delay={1}>
              <p className="agency-founder-lead">Nous recrutons</p>
              <h3>WebFitYou grandit</h3>
              <p>
                Nous cherchons des talents passionnes pour rejoindre notre
                equipe. Developpeurs, designers, marketeurs, consultants... Si
                vous partagez notre vision d'un digital plus humain et innovant,
                nous aimerions vous rencontrer !
              </p>
              <Link className="services-solution-link" to="/contact">
                Rejoindre l'equipe
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Technologies de Pointe</h2>
            <p>Nous utilisons les meilleures technologies pour des resultats optimaux</p>
          </div>

          <div className="services-tech-panel card" data-reveal>
            <div className="services-tech-row">
              <div className="services-tech-track">
                {[...technologies, ...technologies].map((technology, index) => (
                  <span className="services-tech-pill" key={`${technology}-${index}`}>
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="stats-strip agency-stats-strip" data-reveal>
            {keyStats.map((stat) => (
              <article className="stat-card agency-stat-card" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
                <small>{stat.detail}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <article className="feature-band agency-final-cta" data-reveal>
            <div>
              <span className="eyebrow">Pret a nous rejoindre ?</span>
              <h2 className="section-title">
                Decouvrez comment nous pouvons transformer votre
                <span className="inline-highlight"> presence digitale</span> et
                booster votre croissance.
              </h2>
              <p>
                Chez WebFitYou, nous croyons que chaque entrepreneur merite
                d'avoir une presence digitale professionnelle, sans les
                complications techniques et les couts prohibitifs des agences
                traditionnelles.
              </p>
              <p>
                Notre approche unique combine le meilleur de deux mondes : la
                puissance de l'Intelligence Artificielle pour l'optimisation SEO
                automatisee et l'expertise humaine pour un accompagnement
                personnalise.
              </p>
              <p>
                Nous automatisons ce qui peut l'etre pour vous faire gagner du
                temps et de l'argent, tout en gardant l'humain au coeur de notre
                rela{/* tion avec vous. */}
              </p>
            </div>

            <div className="agency-final-actions">
              <Link className="button button-secondary" to="/contact">
                Discutons de votre projet
              </Link>
              <Link className="button button-secondary pricing-contact-style" to="/tarifs">
                Voir nos tarifs
              </Link>
            </div>
          </article>
        </div>
      </section>
    </SiteLayout>
  );
}
