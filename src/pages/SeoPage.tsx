import { PageHero } from "../components/PageHero";
import { SiteLayout } from "../components/SiteLayout";
import { usePageMeta } from "../hooks/usePageMeta";

const keyStats = [
  {
    value: "5.6 Mrd",
    label: "Recherches Google par jour"
  },
  {
    value: "92%",
    label: "Des clics sur les 3 premiers resultats"
  },
  {
    value: "+1000%",
    label: "De trafic en plus en moyenne"
  }
];

const pillars = [
  {
    title: "SEO Technique",
    points: [
      "Vitesse de chargement optimale",
      "Architecture de site claire",
      "Compatibilite mobile (responsive)",
      "Securite HTTPS",
      "Donnees structurees (Schema.org)"
    ]
  },
  {
    title: "SEO Contenu",
    points: [
      "Mots-cles pertinents et bien places",
      "Contenu original et de qualite",
      "Balises meta optimisees",
      "Structure H1-H6 logique",
      "Redaction orientee utilisateur"
    ]
  },
  {
    title: "SEO Off-page",
    points: [
      "Backlinks de qualite",
      "Autorite de domaine",
      "Presence sur reseaux sociaux",
      "Citations et mentions",
      "Partenariats strategiques"
    ]
  }
];

const comparison = [
  {
    title: "Avec SEO",
    points: [
      "Top 3 sur Google pour vos mots-cles",
      "Trafic organique qualifie gratuit",
      "Credibilite et confiance accrues",
      "ROI exceptionnel sur le long terme",
      "Independance vis-a-vis de la publicite payante"
    ]
  },
  {
    title: "Sans SEO",
    points: [
      "Invisible sur Google (page 3+)",
      "Dependance totale aux publicites payantes",
      "Couts d'acquisition clients eleves",
      "Faible trafic organique",
      "Concurrence vous depasse"
    ]
  }
];

const approachSteps = [
  {
    number: "1",
    title: "Audit IA",
    text: "Notre IA analyse 200+ criteres SEO de votre site en quelques minutes"
  },
  {
    number: "2",
    title: "Strategie",
    text: "Plan d'optimisation personnalise base sur vos concurrents et votre marche"
  },
  {
    number: "3",
    title: "Optimisation",
    text: "Implementation technique, contenu optimise, structure parfaite"
  },
  {
    number: "4",
    title: "Suivi",
    text: "Dashboard en temps reel pour suivre l'evolution de vos positions Google"
  }
];

const results = [
  {
    value: "+350%",
    label: "Trafic organique moyen"
  },
  {
    value: "Top 3",
    label: "Position Google moyenne"
  },
  {
    value: "+500%",
    label: "Conversions en plus"
  },
  {
    value: "3-6 mois",
    label: "Delai moyen de resultats"
  }
];

export function SeoPage() {
  usePageMeta(
    "SEO | WebFitYou Marseille",
    "Dominez Google avec une approche SEO structuree, durable et dopee a l'intelligence artificielle."
  );

  return (
    <SiteLayout footerDescription="Un SEO pense pour etre plus visible, plus durable et plus rentable sur Google.">
      <PageHero
        title={
          <>
            SEO: Dominez Google avec <span className="inline-highlight">l'IA</span>
          </>
        }
        description="5,6 milliards de recherches par jour sur Google. Votre site apparait-il dans les premiers resultats ?"
        panelClassName="page-hero-panel-transparent"
      />

      <section className="section">
        <div className="container">
          <div className="stats-strip seo-stats-strip" data-reveal>
            {keyStats.map((item) => (
              <article className="stat-card seo-stat-card" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-2 seo-intro-grid">
            <article className="card seo-intro-card" data-reveal>
              <span className="eyebrow">Qu'est-ce que le SEO ?</span>
              <h2 className="section-title">Search Engine Optimization</h2>
              <p>
                Le SEO (Search Engine Optimization) est l'ensemble des techniques visant a
                ameliorer le positionnement de votre site web dans les resultats de Google
                et autres moteurs de recherche. Un bon SEO genere du trafic qualifie
                gratuit et durable.
              </p>
            </article>

            <article className="card seo-intro-card" data-reveal data-delay={1}>
              <span className="eyebrow">Pourquoi le SEO est crucial</span>
              <h2 className="section-title">Pourquoi le SEO est crucial</h2>
              <p>
                92% des internautes ne consultent que la premiere page de Google.
                Si vous n'etes pas dans le top 10, vous etes invisible pour vos
                clients potentiels. Le SEO est le levier marketing le plus rentable
                a long terme.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Les 3 Piliers du SEO</h2>
          </div>

          <div className="grid grid-3">
            {pillars.map((pillar, index) => (
              <article className="card" data-reveal data-delay={index} key={pillar.title}>
                <h3>{pillar.title}</h3>
                <ul className="list">
                  {pillar.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Avec ou Sans SEO ?</h2>
          </div>

          <div className="grid grid-2 seo-comparison-grid">
            {comparison.map((item, index) => (
              <article
                className={`card seo-comparison-card ${item.title === "Avec SEO" ? "after-card" : "before-card"}`}
                data-reveal
                data-delay={index}
                key={item.title}
              >
                <h3>{item.title}</h3>
                <ul className="before-after-list seo-comparison-list">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Notre Approche SEO Dopee a l'IA</h2>
            <p>
              WebFitYou utilise l'intelligence artificielle pour automatiser et
              optimiser votre referencement. Resultat : des performances SEO
              superieures en moins de temps.
            </p>
          </div>

          <div className="grid grid-4">
            {approachSteps.map((step, index) => (
              <article className="timeline seo-step-card" data-reveal data-delay={index} key={step.number}>
                <span className="pricing-inclusion-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Resultats de nos Clients</h2>
          </div>

          <div className="grid grid-4 seo-results-grid">
            {results.map((item, index) => (
              <article className="stat-card seo-result-card" data-reveal data-delay={index} key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
