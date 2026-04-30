import { Link } from "react-router-dom";
import chatgptImage from "../../assets/img/chatgpt.webp";
import clefsImage from "../../assets/img/clefs.webp";
import identitevisuelImage from "../../assets/img/identitevisuel.webp";
import n8nImage from "../../assets/img/n8n.webp";
import proImage from "../../assets/img/pro.webp";
import reseauxImage from "../../assets/img/reseaux.webp";
import rouageImage from "../../assets/img/rouage.webp";
import { PageHero } from "../components/PageHero";
import { SiteLayout } from "../components/SiteLayout";
import { usePageMeta } from "../hooks/usePageMeta";

const solutions = [
  {
    title: "Sites Web Cle-en-Main",
    lead: "Professionnels, modernes et optimises",
    text: "Sites web responsive avec design sur-mesure, optimisations techniques avancees et integrations completes pour votre business.",
    points: [
      "Design moderne et responsive",
      "Developpement sur-mesure",
      "Integration CMS facile",
      "Optimisation des performances",
      "Maintenance incluse"
    ],
    href: "/contact"
  },
  {
    title: "SEO Automatise par IA",
    lead: "Referencement nouvelle generation",
    text: "Intelligence artificielle avancee qui optimise automatiquement votre referencement naturel avec validation humaine pour des resultats garantis.",
    points: [
      "Analyse semantique IA avancee",
      "Optimisation technique automatique",
      "Contenu SEO genere par IA",
      "Suivi des positions en temps reel",
      "Rapports mensuels detailles"
    ],
    href: "/referencement"
  },
  {
    title: "Optimisation GEO",
    lead: "Visibilite sur ChatGPT, Claude & Perplexity",
    text: "Devenez la reference recommandee par les intelligences artificielles. Notre expertise unique en Generative Engine Optimization positionne votre entreprise dans les reponses de ChatGPT, Claude, Perplexity et autres IA generatives utilisees par 100 millions de personnes chaque semaine.",
    points: [
      "Structuration du contenu pour IA",
      "Citations et sources optimisees",
      "Fichier ai.txt strategique",
      "Optimisation Schema.org avancee",
      "Monitoring des recommandations IA",
      "Rapports de visibilite GEO mensuelle"
    ],
    href: "/referencement"
  },
  {
    title: "Reseaux Sociaux",
    lead: "Strategie et contenus visuels",
    text: "Strategie complete avec creation de contenus visuels percutants et planification automatisee pour booster votre presence digitale.",
    points: [
      "Strategie personnalisee",
      "Creation de visuels professionnels",
      "Calendrier editorial optimise",
      "Publication automatisee",
      "Analytics detaillees"
    ],
    href: "/contact"
  },
  {
    title: "Identite Visuelle",
    lead: "Logo et charte graphique complete",
    text: "Creation d'une identite visuelle professionnelle et coherente pour renforcer l'image de votre marque sur tous les supports.",
    points: [
      "Logo professionnel vectoriel",
      "Charte graphique complete",
      "Declinaisons print/digital",
      "Templates personnalises",
      "Fichiers sources fournis"
    ],
    href: "/contact"
  },
  {
    title: "Automatisations N8N",
    lead: "Workflows intelligents",
    text: "Automatisations avancees pour optimiser vos processus marketing et gagner du temps avec des workflows sur-mesure.",
    points: [
      "Automatisation d'emails",
      "Integrations API",
      "Workflows personnalises",
      "Reporting automatique",
      "Maintenance incluse"
    ],
    href: "/contact"
  },
  {
    title: "Accompagnement Humain",
    lead: "Support personnalise et conseil strategique",
    text: "Accompagnement personnalise avec un expert dedie pour vous guider a chaque etape de votre transformation digitale.",
    points: [
      "Consultant senior dedie",
      "Appels strategiques reguliers",
      "Formation incluse",
      "Support reactif",
      "Conseils personnalises"
    ],
    href: "/contact"
  }
];

const processSteps = [
  {
    step: "01",
    title: "Audit Strategique",
    text: "Analyse complete de votre ecosysteme digital et definition d'une strategie sur-mesure",
    duration: "1 jour"
  },
  {
    step: "02",
    title: "Creation & Developpement",
    text: "Developpement de vos outils digitaux avec les dernieres technologies et meilleures pratiques",
    duration: "3-5 jours"
  },
  {
    step: "03",
    title: "Optimisation IA",
    text: "Optimisation automatisee par intelligence artificielle pour des performances maximales",
    duration: "1-2 jours"
  },
  {
    step: "04",
    title: "Suivi & Croissance",
    text: "Accompagnement continu et optimisations basees sur les donnees de performance",
    duration: "Permanent"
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

const guarantees = [
  {
    title: "Satisfaction Garantie",
    text: "30 jours satisfait ou rembourse, sans conditions"
  },
  {
    title: "Livraison Express",
    text: "Respect des delais ou remboursement partiel"
  },
  {
    title: "Resultats Mesurables",
    text: "Amelioration du trafic garantie ou optimisations gratuites"
  }
];

const solutionImages: Record<string, string> = {
  "Sites Web Cle-en-Main": clefsImage,
  "SEO Automatise par IA": rouageImage,
  "Optimisation GEO": chatgptImage,
  "Reseaux Sociaux": reseauxImage,
  "Identite Visuelle": identitevisuelImage,
  "Automatisations N8N": n8nImage,
  "Accompagnement Humain": proImage
};

export function ServicesPage() {
  usePageMeta(
    "Services | WebFitYou Marseille",
    "Solutions digitales revolutionnaires qui combinent intelligence artificielle et expertise humaine pour accelerer votre presence digitale."
  );

  return (
    <SiteLayout footerDescription="Des solutions digitales concues pour accelerer votre croissance avec clarte, vitesse et impact.">
      <PageHero
        title={
          <>
            Transformez votre <span className="inline-highlight">presence digitale</span>
          </>
        }
        description="Solutions digitales revolutionnaires qui combinent intelligence artificielle et expertise humaine pour des resultats exceptionnels."
        panelClassName="page-hero-panel-transparent"
      >
        <div className="hero-actions services-hero-actions services-top-actions">
          <Link className="button button-primary" to="/contact">
            Demarrer mon projet
          </Link>
          <Link  className="button button-secondary" to="/tarifs">
            Voir les tarifs
          </Link>
        </div>
      </PageHero>

      <section className="section services-sticky-section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Nos Solutions</h2>
            <p>
              Chaque service est concu pour maximiser votre impact digital avec
              des technologies de pointe
            </p>
          </div>

          <div className="services-solutions-stack">
            {solutions.map((solution, index) => (
              <div className="services-solution-stage" key={solution.title}>
                <article
                  className={`card services-solution-card${solutionImages[solution.title] ? " services-solution-card-featured" : ""}`}
                >
                  <div className="services-solution-content">
                    <div className="services-solution-text">
                      <div className="services-solution-copy">
                        <p className="services-solution-lead">{solution.lead}</p>
                        <h3>{solution.title}</h3>
                        <p>{solution.text}</p>
                      </div>

                      <div className="services-solution-list">
                        <strong>Ce que nous mettons en place :</strong>
                        <ul className="list">
                          {solution.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>

                      <Link className="services-solution-link" to={solution.href}>
                        En savoir plus
                      </Link>
                    </div>

                    {solutionImages[solution.title] ? (
                      <div className="services-solution-media" aria-hidden="true">
                        <img src={solutionImages[solution.title]} alt="" />
                      </div>
                    ) : null}
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Notre Processus</h2>
            <p>
              Une methodologie eprouvee qui garantit des resultats
              exceptionnels en un temps record
            </p>
          </div>

          <div className="services-process-shell">
            <div className="grid grid-4 services-process-grid">
              {processSteps.map((step, index) => (
                <article
                  className="timeline services-process-card"
                  data-reveal
                  data-delay={index}
                  key={step.step}
                >
                  <span className="services-process-step">{step.step}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                  <span className="services-process-duration">{step.duration}</span>
                </article>
              ))}
            </div>

            <div className="services-process-arrows" aria-hidden="true">
              <div className="services-process-arrow services-process-arrow-1">
                <span>&rarr;</span>
              </div>
              <div className="services-process-arrow services-process-arrow-2">
                <span>&rarr;</span>
              </div>
              <div className="services-process-arrow services-process-arrow-3">
                <span>&rarr;</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Technologies Avancees</h2>
            <p>
              Nous utilisons les dernieres technologies pour vous donner un
              avantage concurrentiel decisif
            </p>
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
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Nos Garanties</h2>
            <p>Votre tranquillite d'esprit est notre priorite absolue</p>
          </div>

          <div className="grid grid-3 services-guarantees-grid">
            {guarantees.map((guarantee, index) => (
              <article className="card services-guarantee-card" data-reveal data-delay={index} key={guarantee.title}>
                <h3>{guarantee.title}</h3>
                <p>{guarantee.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

    </SiteLayout>
  );
}
