import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { SiteLayout } from "../components/SiteLayout";
import { usePageMeta } from "../hooks/usePageMeta";

const agencyChoices = [
  {
    title: "A propos",
    text: "Decouvrez la vision, la methode et la maniere dont WebFitYou accompagne les projets digitaux avec clarte et exigence.",
    href: "/agence/a-propos"
  },
  {
    title: "Votre Agence a Marseille",
    text: "Explorez le positionnement local de WebFitYou Marseille et notre approche pour les entrepreneurs, PME et professionnels de la region.",
    href: "/agence/marseille"
  }
];

export function AgencyPage() {
  usePageMeta(
    "L'agence | WebFitYou Marseille",
    "Choisissez la page qui vous interesse entre A propos et Votre Agence a Marseille."
  );

  return (
    <SiteLayout footerDescription="Une agence digitale qui allie proximite, execution et vision business.">
      <PageHero
        title="L'agence WebFitYou"
        description="Choisissez l'entree qui vous correspond pour decouvrir notre approche, notre positionnement et notre ancrage a Marseille."
        panelClassName="page-hero-panel-transparent"
      />

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Deux facons de decouvrir l'agence</h2>
            <p>
              Accedez directement a la presentation generale de WebFitYou ou a
              notre lecture plus locale en tant qu'agence basee a Marseille.
            </p>
          </div>

          <div className="grid grid-2 agency-choice-grid">
            {agencyChoices.map((item, index) => (
              <article className="card agency-choice-card" data-reveal data-delay={index} key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <Link className="services-solution-link" to={item.href}>
                  Ouvrir cette page
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
