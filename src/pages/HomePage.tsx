import { Link } from "react-router-dom";
import { SiteLayout } from "../components/SiteLayout";
import { CinematicHero } from "../components/ui/CinematicHero";
import { usePageMeta } from "../hooks/usePageMeta";

const positioningItems = [
  {
    title: "Le web a change",
    text: "Aujourd'hui, un site ne doit pas seulement etre beau. Il doit etre trouve, compris vite et capable de transformer le trafic en demandes concretes."
  },
  {
    title: "Expert SEO + IA",
    text: "WebFitYou met l'accent sur la creation de sites sur-mesure, le SEO soutenu par l'IA et une approche orientee performance pour gagner en visibilite locale."
  }
];

const seoGeoItems = [
  {
    title: "SEO classique",
    text: "Le SEO traditionnel (Search Engine Optimization) vous positionne sur Google. C'est essentiel, mais ce n'est plus suffisant. Vos clients utilisent desormais ChatGPT, Claude et Perplexity pour trouver des solutions a leurs problemes."
  },
  {
    title: "GEO nouvelle generation",
    text: "Le GEO (Generative Engine Optimization) optimise votre contenu pour etre recommande par les intelligences artificielles. WebFitYou est pionnier en France sur cette technologie revolutionnaire."
  },
  {
    title: "Resultat",
    text: (
      <>
        Notre approche unique combine les deux : vous dominez Google ET vous etes recommande par les IA.
        <br />
        Resultat : une visibilite maximale et un avantage concurrentiel decisif sur votre marche.
      </>
    )
  }
];

const promiseItems = [
  {
    title: "Livraison Express",
    text: "Site web professionnel livré en 7 jours maximum."
  },
  {
    title: "SEO Automatisé par IA",
    text: "Référencement naturel optimisé par Intelligence Artificielle avec validation humaine pour des résultats garantis."
  },
  {
    title: "Accompagnement Humain",
    text: "Support personnalisé et conseil stratégique inclus."
  }
];

export function HomePage() {
  usePageMeta(
    "WebFitYou Marseille | Agence web a Marseille",
    "WebFitYou imagine des experiences digitales premium, des sites sur-mesure et une strategie SEO + IA pour gagner en visibilite."
  );

  return (
    <SiteLayout footerDescription="Sites web, strategie digitale et referencement pour entreprises ambitieuses.">
      <CinematicHero />

      <section className="section section-hero-bridge">
        <div className="container">
          <div className="section-intro section-intro-centered">
              <h2 className="section-title">Pourquoi choisir une agence web nouvelle generation ?</h2>
            <p>
              Le positionnement visible sur WebFitYou repose sur une idee simple :
              un site doit allier design premium, referencement intelligent et impact
              commercial concret.
            </p>
          </div>

          <div className="grid grid-2 home-positioning-grid">
            {positioningItems.map((item, index) => (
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
          <article className="card seo-geo-panel" data-reveal>
            <h2 className="section-title seo-geo-panel-title">SEO + GEO = Visibilite maximale</h2>

            <div className="grid grid-3 seo-geo-panel-grid">
              {seoGeoItems.map((item) => (
                <div className="seo-geo-panel-item" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section section-sites-created">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">500+ sites créés, 100% optimisés IA</h2>
            <p>
              Depuis 2022, nous avons créé plus de 500 sites web pour des entrepreneurs,
              PME et professionnels. Chaque projet bénéficie de notre expertise unique
              en SEO automatisé par IA et en optimisation GEO.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-before-after">
        <div className="container">
          <div className="before-after-section" data-reveal>
            <article className="card before-after-card before-card">
              <h3>AVANT</h3>
              <p className="before-after-lead">Visibilité limitée</p>
              <ul className="before-after-list">
                <li>Page 3-4 sur Google</li>
                <li>Invisible sur ChatGPT, Claude, Perplexity</li>
                <li>Faible trafic organique</li>
                <li>Peu de demandes de contact</li>
              </ul>
            </article>

            <div className="before-after-arrow" aria-hidden="true">
              <span>&rarr;</span>
            </div>

            <article className="card before-after-card after-card">
              <h3>APRÈS WebFitYou</h3>
              <p className="before-after-lead">Domination totale</p>
              <ul className="before-after-list">
                <li>#1-3 sur Google pour vos mots-clés</li>
                <li>Recommandé par ChatGPT et les IA</li>
                <li>x4.2 de trafic organique en 3 mois</li>
                <li>x3 demandes de contact qualifiées</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-cases-clients">
        <div className="container">
          <div className="cases-clients-note" data-reveal>
            <p>
              Nos clients constatent en moyenne une multiplication par 4.2 de leur
              trafic organique dans les 3 premiers mois. Certains apparaissent deja
              dans les recommandations de ChatGPT et dominent leur marche sur Google.
            </p>
            <Link className="cases-clients-link" to="/realisations">
              Voir tous nos cas clients
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered">
            <h2 className="section-title">Pourquoi choisir WebFitYou ?</h2>
            <p>
              Une approche révolutionnaire combinant intelligence artificielle et expertise humaine
            </p>
          </div>

          <div className="grid grid-3 home-promise-grid">
            {promiseItems.map((item) => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
