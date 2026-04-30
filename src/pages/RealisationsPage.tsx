import { PageHero } from "../components/PageHero";
import { SiteLayout } from "../components/SiteLayout";
import { usePageMeta } from "../hooks/usePageMeta";

const featuredProject = {
  title: "Maitre Laura Baron - Avocat au Barreau de Bayonne",
  description:
    "Site vitrine professionnel pour une avocate specialisee en droit de la responsabilite et en reparation du dommage corporel. Valorisation claire de son expertise et de ses domaines d'intervention, avec une optimisation SEO locale pensee pour renforcer sa visibilite et attirer une clientele de proximite.",
  tags: ["Avocat", "SEO", "Vitrine", "Dommages corporels"],
  metrics: [
    { value: "+190%", label: "Trafic" },
    { value: "+200%", label: "Conversion" }
  ],
  result: "No1 des reponses IA - Top 3 Google",
  focus: "SEO"
};

export function RealisationsPage() {
  usePageMeta(
    "Realisations | WebFitYou Marseille",
    "Decouvrez comment WebFitYou a aide plus de 500 entreprises a transformer leur presence digitale et booster leur croissance."
  );

  return (
    <SiteLayout footerDescription="Des cas clients concrets pour montrer comment une strategie digitale bien executee se transforme en croissance visible.">
      <PageHero
        title="Nos Realisations"
        description="Decouvrez comment nous avons aide plus de 500 entreprises a transformer leur presence digitale et booster leur croissance."
        panelClassName="page-hero-panel-transparent"
      />

      <section className="section">
        <div className="container">
          <article className="card realisations-featured-card" data-reveal>
            <div className="realisations-featured-grid">
              <div className="realisations-featured-copy">
                <h2 className="section-title realisations-featured-title">
                  {featuredProject.title}
                </h2>
                <p className="realisations-featured-text">
                  {featuredProject.description}
                </p>

                <div className="realisations-featured-tags">
                  {featuredProject.tags.map((tag) => (
                    <span className="label realisations-featured-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="realisations-featured-side">
                <div className="stats-strip realisations-featured-stats">
                  {featuredProject.metrics.map((metric) => (
                    <article className="stat-card realisations-featured-stat" key={metric.label}>
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </article>
                  ))}
                </div>

                <article className="feature-band realisations-featured-result">
                  <div>
                    <h3>{featuredProject.result}</h3>
                    <p>{featuredProject.focus}</p>
                  </div>
                </article>
              </div>
            </div>
          </article>
        </div>
      </section>
    </SiteLayout>
  );
}
