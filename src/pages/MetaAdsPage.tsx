import { PageHero } from "../components/PageHero";
import { SiteLayout } from "../components/SiteLayout";
import { usePageMeta } from "../hooks/usePageMeta";

const keyStats = [
  { value: "3 Mrd", label: "Utilisateurs actifs sur Meta" },
  { value: "10x", label: "ROI moyen de nos campagnes" },
  { value: "65%", label: "Des utilisateurs achetent via les reseaux sociaux" }
];

const platforms = [
  {
    number: "1",
    title: "Facebook",
    text: "2,9 milliards d'utilisateurs. Ideal pour B2C, services locaux, generation de leads"
  },
  {
    number: "2",
    title: "Instagram",
    text: "2 milliards d'utilisateurs. Parfait pour les marques visuelles, mode, lifestyle"
  },
  {
    number: "3",
    title: "Messenger",
    text: "Conversations directes avec vos clients potentiels via publicites"
  },
  {
    number: "4",
    title: "Audience Network",
    text: "Reseau de milliers d'apps et sites partenaires de Meta"
  }
];

const objectives = [
  {
    title: "Notoriete",
    points: [
      "Faire connaitre votre marque",
      "Augmenter votre portee",
      "Generer des vues video"
    ]
  },
  {
    title: "Consideration",
    points: [
      "Generer du trafic vers votre site",
      "Obtenir des interactions (likes, partages)",
      "Collecter des contacts qualifies"
    ]
  },
  {
    title: "Conversion",
    points: [
      "Generer des ventes",
      "Obtenir des inscriptions",
      "Inciter a l'action immediate"
    ]
  }
];

const comparison = [
  {
    title: "Avec Meta Ads",
    points: [
      "Touchez vos clients la ou ils passent 2h30 par jour",
      "Ciblage ultra-precis par centres d'interet",
      "Formats visuels engageants (images, videos, carrousels)",
      "Retargeting puissant : reconvertissez vos visiteurs",
      "Test A/B automatise pour optimiser vos resultats"
    ]
  },
  {
    title: "Sans Meta Ads",
    points: [
      "Portee organique Facebook < 5% de vos abonnes",
      "Invisible sur Instagram sans publicite",
      "Concurrents captent votre audience cible",
      "Croissance lente et difficile",
      "Impossible de cibler precisement vos clients ideaux"
    ]
  }
];

const approachSteps = [
  {
    number: "1",
    title: "Strategie Creative",
    text: "Personas clients, angles creatifs, messages percutants"
  },
  {
    number: "2",
    title: "Creation Visuelle",
    text: "Images, videos, carrousels optimises pour mobile"
  },
  {
    number: "3",
    title: "Ciblage Precis",
    text: "Audiences personnalisees, lookalike, retargeting"
  },
  {
    number: "4",
    title: "Optimisation IA",
    text: "Tests A/B automatiques, ajustements en temps reel"
  }
];

const results = [
  { value: "-50%", label: "Reduction cout par acquisition" },
  { value: "+400%", label: "Augmentation taux d'engagement" },
  { value: "8.2", label: "ROAS moyen (retour sur depense pub)" },
  { value: "72h", label: "Premieres conversions qualifiees" }
];

export function MetaAdsPage() {
  usePageMeta(
    "Meta Ads | WebFitYou Marseille",
    "Touchez 3 milliards de clients potentiels avec des campagnes Meta Ads plus precises, plus visuelles et mieux optimisees."
  );

  return (
    <SiteLayout footerDescription="Des campagnes Meta Ads plus ciblees, plus creatives et mieux optimisees pour transformer l'attention en clients.">
      <PageHero
        title={
          <>
            Meta Ads: Touchez <span className="inline-highlight">3 Milliards</span> de Clients Potentiels
          </>
        }
        description="Facebook et Instagram reunissent 3 milliards d'utilisateurs actifs. Ciblez precisement vos clients ideaux et transformez-les en acheteurs."
        panelClassName="page-hero-panel-transparent"
      />

      <section className="section">
        <div className="container">
          <div className="stats-strip meta-ads-stats-strip" data-reveal>
            {keyStats.map((item) => (
              <article className="stat-card meta-ads-stat-card" key={item.label}>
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
              <h2 className="section-title">Publicite Facebook & Instagram</h2>
              <p>
                Meta Ads (anciennement Facebook Ads) est la plateforme
                publicitaire qui vous permet de diffuser des annonces sur
                Facebook, Instagram, Messenger et le reseau Audience Network.
                Ciblage ultra-precis par centres d'interet, comportement et
                demographie.
              </p>
            </article>

            <article className="card seo-intro-card" data-reveal data-delay={1}>
              <p>
                Meta possede les donnees les plus precises sur les utilisateurs :
                age, localisation, centres d'interet, comportements d'achat.
                Vous touchez exactement les personnes susceptibles d'acheter vos
                produits.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">4 Plateformes, 1 Gestionnaire</h2>
          </div>

          <div className="grid grid-4">
            {platforms.map((item, index) => (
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
            <h2 className="section-title">3 Objectifs de Campagne</h2>
          </div>

          <div className="grid grid-3">
            {objectives.map((item, index) => (
              <article className="card meta-ads-objective-card" data-reveal data-delay={index} key={item.title}>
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
            <h2 className="section-title">Avec ou Sans Meta Ads ?</h2>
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
            <h2 className="section-title">Notre Approche Meta Ads Optimisee par IA</h2>
            <p>
              Creations visuelles percutantes, ciblage precis et optimisation IA
              pour transformer vos followers en clients.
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
