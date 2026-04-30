import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { SiteLayout } from "../components/SiteLayout";
import { usePageMeta } from "../hooks/usePageMeta";

const referencementChoices = [
  {
    title: "SEO",
    text: "Travaillez votre visibilite organique avec une structure solide, des contenus utiles et une vraie logique de progression.",
    href: "/referencement/seo"
  },
  {
    title: "GEO",
    text: "Optimisez votre presence pour les moteurs generatifs et les nouvelles habitudes de recherche pilotees par l'IA.",
    href: "/referencement/geo"
  },
  {
    title: "Google Ads",
    text: "Activez des campagnes plus directes pour capter la demande au bon moment et transformer l'intention en prises de contact.",
    href: "/referencement/google-ads"
  },
  {
    title: "Meta Ads",
    text: "Developpez votre visibilite sur Facebook et Instagram avec des campagnes pensees pour l'attention, le ciblage et la conversion.",
    href: "/referencement/meta-ads"
  },
  {
    title: "Leads",
    text: "Structurez vos points de contact, votre acquisition et votre parcours pour generer des demandes plus qualifiees.",
    href: "/referencement/leads"
  }
];

export function ReferencementPage() {
  usePageMeta(
    "Referencement | WebFitYou Marseille",
    "Choisissez votre entree entre SEO, GEO, Google Ads, Meta Ads et generation de leads."
  );

  return (
    <SiteLayout footerDescription="Une approche d'acquisition plus lisible, plus segmentee et reliee a vos vrais objectifs business.">
      <PageHero
        title="Referencement & Acquisition"
        description="Choisissez le levier qui vous interesse pour decouvrir notre approche entre SEO, GEO, Google Ads, Meta Ads et generation de leads."
        panelClassName="page-hero-panel-transparent"
      />

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Cinq leviers a explorer</h2>
            <p>
              Chaque page detaille un axe de visibilite specifique, avec sa
              logique, ses usages et la maniere dont WebFitYou peut vous
              accompagner.
            </p>
          </div>

          <div className="grid grid-3 referencement-choice-grid">
            {referencementChoices.map((item, index) => (
              <article className="card agency-choice-card" data-reveal data-delay={index % 3} key={item.title}>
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
