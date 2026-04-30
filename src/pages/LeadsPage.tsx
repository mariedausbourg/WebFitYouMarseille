import { PageHero } from "../components/PageHero";
import { SiteLayout } from "../components/SiteLayout";
import { usePageMeta } from "../hooks/usePageMeta";

const keyStats = [
  { value: "+220%", label: "Leads qualifies en plus" },
  { value: "72%", label: "Taux de conversion moyen" },
  { value: "24h", label: "Temps de reponse optimal" }
];

const leadTypes = [
  "Froid : decouvre votre marque et cherche des reponses.",
  "Tiede : compare des solutions et evalue son budget.",
  "Chaud : pret a acheter, attend une offre claire."
];

const whyItems = [
  {
    title: "Croissance previsible",
    text: "Un flux regulier de leads permet d'anticiper le chiffre d'affaires et de stabiliser la tresorerie."
  },
  {
    title: "ROI mesurable",
    text: "Chaque action marketing est liee a un resultat concret : une demande, un appel, un devis."
  },
  {
    title: "Avantage concurrentiel",
    text: "Les marques visibles au bon moment captent les intentions avant les autres."
  }
];

const methodSteps = [
  {
    number: "1",
    title: "Attraction ciblee",
    text: "Contenus optimises pour Google et les IA generatives afin d'attirer les bonnes intentions."
  },
  {
    number: "2",
    title: "Conversion intelligente",
    text: "Pages optimisees, preuves sociales et CTAs clairs pour transformer les visites en demandes."
  },
  {
    number: "3",
    title: "Nurturing automatise",
    text: "Relances et sequences pour convertir les leads tiedes en clients."
  },
  {
    number: "4",
    title: "Optimisation continue",
    text: "Analyse des donnees et amelioration permanente du cout par lead."
  }
];

const results = [
  { value: "+3x", label: "Leads mensuels" },
  { value: "-40%", label: "Cout par lead" },
  { value: "+65%", label: "Taux de conversion" },
  { value: "30j", label: "Temps moyen d'impact" }
];

export function LeadsPage() {
  usePageMeta(
    "Leads | WebFitYou Marseille",
    "Multipliez vos demandes qualifiees avec une approche qui relie IA, SEO, GEO, Ads et conversion."
  );

  return (
    <SiteLayout footerDescription="Une strategie de generation de leads plus claire, plus mesurable et mieux reliee a vos vrais objectifs commerciaux.">
      <PageHero
        title={
          <>
            Leads: multipliez vos demandes <span className="inline-highlight">qualifiees</span>
          </>
        }
        description="Un lead est une opportunite commerciale. Notre approche IA + SEO + GEO transforme votre visibilite en demandes concretes et mesurables."
        panelClassName="page-hero-panel-transparent"
      />

      <section className="section">
        <div className="container">
          <div className="stats-strip leads-stats-strip" data-reveal>
            {keyStats.map((item) => (
              <article className="stat-card leads-stat-card" key={item.label}>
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
              <h2 className="section-title">Definition simple</h2>
              <p>
                Un lead est un contact qui a montre un interet pour vos services :
                formulaire, appel, demande de devis ou reservation. C'est la
                premiere etape vers un client.
              </p>
            </article>

            <article className="card seo-intro-card" data-reveal data-delay={1}>
              <ul className="list">
                {leadTypes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Pourquoi les leads sont vitaux</h2>
          </div>

          <div className="grid grid-3">
            {whyItems.map((item, index) => (
              <article className="card" data-reveal data-delay={index} key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Methode WebFitYou</h2>
            <p>
              Nous combinons SEO, GEO, Ads et automatisations IA pour augmenter
              de maniere exponentielle le volume et la qualite des leads.
            </p>
          </div>

          <div className="grid grid-4">
            {methodSteps.map((step, index) => (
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
            <h2 className="section-title">Resultats que nos clients constatent</h2>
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
