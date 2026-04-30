import { PageHero } from "../components/PageHero";
import { SiteLayout } from "../components/SiteLayout";
import { usePageMeta } from "../hooks/usePageMeta";

const keyStats = [
  { value: "8x", label: "ROI moyen de nos campagnes" },
  { value: "200%", label: "Augmentation du taux de conversion" },
  { value: "24h", label: "Premieres conversions en moyenne" }
];

const campaignTypes = [
  {
    number: "1",
    title: "Recherche (Search)",
    text: "Annonces textuelles qui apparaissent en tete des resultats Google quand vos clients vous cherchent"
  },
  {
    number: "2",
    title: "Display",
    text: "Annonces visuelles sur 2 millions de sites web et applications du reseau Google"
  },
  {
    number: "3",
    title: "Shopping",
    text: "Fiches produits avec image et prix directement dans les resultats Google"
  },
  {
    number: "4",
    title: "Video (YouTube)",
    text: "Annonces video sur YouTube et le reseau video de Google"
  }
];

const comparison = [
  {
    title: "Avec Google Ads",
    points: [
      "Trafic immediat des le jour 1",
      "Ciblage ultra-precis de vos clients ideaux",
      "Budget maitrise (vous fixez le montant)",
      "Resultats mesurables en temps reel",
      "Test rapide de nouvelles offres ou marches"
    ]
  },
  {
    title: "Sans Google Ads",
    points: [
      "Attendre 3-6 mois pour voir du trafic SEO",
      "Dependance totale au referencement naturel",
      "Couts d'acquisition clients eleves",
      "Faible trafic organique",
      "Concurrents captent vos clients pendant que vous attendez"
    ]
  }
];

const approachSteps = [
  {
    number: "1",
    title: "Audit & Strategie",
    text: "Analyse de votre marche, concurrents et mots-cles a fort potentiel"
  },
  {
    number: "2",
    title: "Creation Campagnes",
    text: "Annonces persuasives, pages de destination optimisees, tracking avance"
  },
  {
    number: "3",
    title: "Optimisation IA",
    text: "Notre IA teste et ameliore vos campagnes 24/7 automatiquement"
  },
  {
    number: "4",
    title: "Reporting",
    text: "Tableau de bord en temps reel : depenses, conversions, ROI"
  }
];

const results = [
  { value: "-40%", label: "Reduction cout par clic moyen" },
  { value: "+300%", label: "Augmentation taux de conversion" },
  { value: "6.5", label: "ROI moyen sur investissement pub" },
  { value: "48h", label: "Premieres conversions qualifiees" }
];

export function GoogleAdsPage() {
  usePageMeta(
    "Google Ads | WebFitYou Marseille",
    "Des clients immediats avec Google Ads et une optimisation continue dopee a l'intelligence artificielle."
  );

  return (
    <SiteLayout footerDescription="Des campagnes Google Ads pensees pour capter la demande vite, controler le budget et convertir plus efficacement.">
      <PageHero
        title={
          <>
            Google Ads: Des Clients Immediats avec <span className="inline-highlight">l'IA</span>
          </>
        }
        description="Apparaissez en tete de Google des aujourd'hui et payez uniquement pour les clics de vos clients potentiels."
        panelClassName="page-hero-panel-transparent"
      />

      <section className="section">
        <div className="container">
          <div className="stats-strip google-ads-stats-strip" data-reveal>
            {keyStats.map((item) => (
              <article className="stat-card google-ads-stat-card" key={item.label}>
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
              <h2 className="section-title">Publicite au Paiement par Clic (PPC)</h2>
              <p>
                Google Ads est la plateforme publicitaire de Google qui vous
                permet d'apparaitre en premiere position des resultats de
                recherche instantanement. Vous ne payez que lorsqu'un utilisateur
                clique sur votre annonce.
              </p>
            </article>

            <article className="card seo-intro-card" data-reveal data-delay={1}>
              <p>
                Contrairement au SEO qui prend du temps, Google Ads genere du
                trafic qualifie des le premier jour. Ideal pour lancer un
                produit, promouvoir une offre ou tester un marche rapidement.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Types de Campagnes Google Ads</h2>
          </div>

          <div className="grid grid-4">
            {campaignTypes.map((item, index) => (
              <article className="timeline seo-step-card" data-reveal data-delay={index} key={item.number}>
                <span className="pricing-inclusion-number">{item.number}</span>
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
            <h2 className="section-title">Avec ou Sans Google Ads ?</h2>
          </div>

          <div className="grid grid-2 seo-comparison-grid">
            {comparison.map((item, index) => (
              <article className="card seo-comparison-card" data-reveal data-delay={index} key={item.title}>
                <h3>{item.title}</h3>
                <ul className="list">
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
            <h2 className="section-title">Notre Approche Google Ads Optimisee par IA</h2>
            <p>
              Notre intelligence artificielle analyse, teste et optimise vos
              campagnes en continu pour maximiser votre retour sur investissement.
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
