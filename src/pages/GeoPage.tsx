import { useState } from "react";
import { PageHero } from "../components/PageHero";
import { SiteLayout } from "../components/SiteLayout";
import { usePageMeta } from "../hooks/usePageMeta";

const keyStats = [
  { value: "100M+", label: "Utilisateurs ChatGPT hebdomadaires" },
  { value: "+400%", label: "Croissance Perplexity en 2024" },
  { value: "2025", label: "L'annee de la revolution GEO" }
];

const geoPillars = [
  "ChatGPT (100M+ utilisateurs/semaine)",
  "Claude (IA conversationnelle avancee)",
  "Perplexity (moteur de recherche IA)"
];

const ecosystemItems = [
  {
    title: "AEO",
    subtitle: "Answer Engine Optimization (2015+)",
    text: "L'AEO est l'optimisation pour les moteurs de reponse en general : Featured Snippets Google, Knowledge Panel, Voice Search (Alexa, Siri), et desormais IA generatives.",
    points: [
      "Featured Snippets Google (Position 0)",
      "Voice Search (Alexa, Google Assistant)",
      "Knowledge Graph & Panels"
    ]
  },
  {
    title: "GEO",
    subtitle: "Generative Engine Optimization (2023+)",
    text: "Le GEO est une branche specialisee de l'AEO, focalisee exclusivement sur l'optimisation pour les IA generatives modernes qui creent du contenu et recommandent des sites.",
    points: [
      "ChatGPT, Claude, Gemini",
      "Perplexity et moteurs IA",
      "Recommandations contextuelles IA"
    ]
  },
  {
    title: "LLMo",
    subtitle: "Large Language Model Optimization",
    text: "Le LLMo est le terme technique equivalent au GEO, utilise dans les milieux de recherche et developpement. Il designe l'optimisation specifique pour les grands modeles de langage (LLMs).",
    points: [
      "Optimisation pour LLMs (GPT, Claude, Llama)",
      "Structuration donnees pour IA",
      "Prompts engineering pour citations"
    ]
  }
];

const chronology = [
  { year: "2015", label: "AEO" },
  { year: "2023", label: "GEO / LLMo" },
  { year: "2025", label: "Domination IA" }
];

const comparisonRows = [
  {
    label: "Objectif",
    seo: "Ranking dans les SERP",
    aeo: "Position zero / Featured Snippet",
    geo: "Recommandation par IA"
  },
  {
    label: "Mots-cles",
    seo: "Essentiels (densite)",
    aeo: "Questions naturelles",
    geo: "Contexte & intent utilisateur"
  },
  {
    label: "Backlinks",
    seo: "Critiques (autorite)",
    aeo: "Importants (credibilite)",
    geo: "Moins prioritaires"
  },
  {
    label: "Contenu",
    seo: "Dense & optimise",
    aeo: "Structure Q&R",
    geo: "Clair & conversationnel"
  },
  {
    label: "Technique",
    seo: "Crawlabilite robots",
    aeo: "Schema.org structure",
    geo: "Structuration donnees IA"
  },
  {
    label: "Delai resultats",
    seo: "3-6 mois",
    aeo: "2-4 mois",
    geo: "1-2 mois"
  }
];

const whyItems = [
  "Visibilite maximale sur Google ET les IA",
  "Couverture totale du parcours client",
  "Avantage concurrentiel decisif"
];

const methodologySteps = [
  {
    number: "1",
    title: "1. Analyse Semantique IA",
    text: "Notre intelligence artificielle analyse en profondeur votre secteur, vos concurrents et les questions reelles posees par vos clients potentiels aux IA generatives.",
    points: [
      "Questions frequentes utilisateurs identifiees",
      "Intent search reel decode par IA",
      "Gaps de contenu vs concurrents reveles"
    ]
  },
  {
    number: "2",
    title: "2. Optimisation Conversationnelle",
    text: "Nous structurons votre contenu pour etre naturellement compris et cite par les IA. Format question-reponse, clarte maximale, citations extraitables.",
    points: [
      "Reponses directes et precises integrees",
      "Format Q&R optimise pour IA",
      "Citations courtes et percutantes creees"
    ]
  },
  {
    number: "3",
    title: "3. Balisage Semantique Avance",
    text: "Implementation de Schema.org FAQPage, fichier ai.txt innovant, structured data enrichie et metadonnees IA-friendly pour faciliter la comprehension par les LLMs.",
    points: [
      "Schema.org FAQPage & Article deployes",
      "Fichier ai.txt strategique (standard 2025)",
      "Structured data enrichie pour IA"
    ]
  },
  {
    number: "4",
    title: "4. Tests & Validation IA",
    text: "Nous testons reellement votre visibilite sur ChatGPT, Claude et Perplexity avec des requetes variees. Validation terrain, pas theorique.",
    points: [
      "Tests ChatGPT sur 20+ requetes reelles",
      "Validation Claude & Perplexity complete",
      "Ajustements iteratifs bases sur resultats"
    ]
  },
  {
    number: "5",
    title: "5. Monitoring Continu GEO",
    text: "Suivi mensuel de vos citations IA, tracking des mentions, analyse de la visibilite et optimisation continue pour maintenir votre domination.",
    points: [
      "Tracking citations IA mensuelles",
      "Analyse mentions & recommandations",
      "Optimisation continue basee sur data"
    ]
  }
];

const caseStudies = [
  {
    title: "Cabinet d'Avocat - Bayonne",
    subtitle: "Droit du dommage corporel",
    before: [
      "Invisible sur ChatGPT & Claude",
      "0 recommandation IA generee",
      "SEO Google uniquement (position 5-8)"
    ],
    after: [
      "Recommande par ChatGPT pour \"avocat dommage corporel Bayonne\"",
      "#1 sur Google + Top 3 ChatGPT simultanement",
      "+180% demandes de contact qualifiees"
    ]
  },
  {
    title: "Clinique Esthetique - Toulouse",
    subtitle: "Medecine esthetique & anti-age",
    before: [
      "Aucune citation sur Perplexity",
      "Invisible sur Claude & ChatGPT",
      "Page 2 Google (position 12-15)"
    ],
    after: [
      "#2 sur ChatGPT \"medecin esthetique Toulouse\"",
      "1ere page Google + Citations Perplexity regulieres",
      "+250% trafic organique total (Google + IA)"
    ]
  }
];

const faqs = [
  {
    question: "Quelle est la difference entre AEO et GEO ?",
    answer:
      "L'AEO (Answer Engine Optimization) est le concept parent qui englobe l'optimisation pour tous les moteurs de reponse (Featured Snippets Google, Voice Search, IA). Le GEO est une branche specialisee de l'AEO focalisee uniquement sur les IA generatives comme ChatGPT, Claude et Perplexity."
  },
  {
    question: "Qu'est-ce que le LLMo exactement ?",
    answer:
      "Le LLMo (Large Language Model Optimization) est le terme technique equivalent au GEO. Il designe l'optimisation specifique pour les grands modeles de langage (LLMs) comme GPT-5, Claude 3, Gemini. C'est le meme concept, mais avec une terminologie plus technique utilisee en R&D."
  },
  {
    question: "Le GEO va-t-il remplacer le SEO ?",
    answer:
      "Non, le GEO et le SEO sont complementaires, pas concurrents. Le SEO optimise pour Google et les moteurs de recherche traditionnels. Le GEO optimise pour ChatGPT, Claude et Perplexity. Les deux sont essentiels en 2025 pour une visibilite maximale. WebFitYou maitrise les deux."
  },
  {
    question: "Combien de temps pour voir des resultats GEO ?",
    answer:
      "Les premiers resultats GEO apparaissent generalement sous 1-2 mois, plus rapide que le SEO traditionnel (3-6 mois). Vous commencez a etre cite par ChatGPT et Claude des le premier mois d'optimisation. L'optimisation continue ameliore ensuite progressivement votre visibilite."
  },
  {
    question: "Mon site existant peut-il etre optimise pour le GEO ?",
    answer:
      "Oui, absolument ! Nous optimisons aussi les sites existants pour le GEO. Nous analysons votre contenu actuel, identifions les opportunites GEO, restructurons vos pages cles, ajoutons le balisage semantique et testons votre visibilite IA. Pas besoin de refaire tout votre site."
  },
  {
    question: "Quels secteurs beneficient le plus du GEO ?",
    answer:
      "Tous les secteurs B2C et services locaux beneficient fortement du GEO : sante, droit, restauration, immobilier, coaching, e-commerce, services a domicile. Si vos clients utilisent ChatGPT pour chercher des solutions, le GEO est crucial."
  },
  {
    question: "Comment mesurer les resultats GEO ?",
    answer:
      "Nous mesurons : (1) Citations IA, (2) Tracking mentions, (3) Trafic referent depuis IA tools, (4) Demandes de contact generees. Reporting mensuel inclus dans tous nos forfaits GEO."
  },
  {
    question: "Pourquoi WebFitYou est leader du GEO en France ?",
    answer:
      "WebFitYou est la premiere et unique agence francaise a maitriser l'ecosysteme complet : SEO + AEO + GEO + LLMo. Nous avons developpe la methodologie GEO des 2023, cree le premier fichier ai.txt en France, et optimise 500+ sites. Personne d'autre n'a cette expertise globale."
  },
  {
    question: "Le GEO fonctionne-t-il pour les sites e-commerce ?",
    answer:
      "Oui, tres bien ! Les utilisateurs demandent a ChatGPT des recommandations de produits, comparaisons, avis. Si votre site e-commerce est optimise GEO, ChatGPT le recommandera naturellement. Nous optimisons fiches produits, descriptions, FAQ et guides d'achat pour maximiser vos citations IA."
  },
  {
    question: "Combien coute une optimisation GEO ?",
    answer:
      "L'optimisation GEO est incluse dans tous nos forfaits. A partir de 49€/mois, vous beneficiez de l'optimisation SEO + GEO combinee. Audit GEO gratuit pour evaluer votre potentiel de visibilite sur les IA. Devis personnalise sous 24h."
  }
];

export function GeoPage() {
  const [openFaq, setOpenFaq] = useState<string | null>(faqs[0]?.question ?? null);

  usePageMeta(
    "GEO | WebFitYou Marseille",
    "Soyez recommande par les IA avec une approche GEO complete, structuree et orientee visibilite sur ChatGPT, Claude et Perplexity."
  );

  return (
    <SiteLayout footerDescription="Une approche GEO pensee pour les IA generatives, les citations et la domination des nouveaux parcours de recherche.">
      <PageHero
        title={
          <>
            Optimisation GEO: Soyez Recommande par les <span className="inline-highlight">IA</span>
          </>
        }
        description="ChatGPT recommande deja des sites a 100 millions d'utilisateurs par semaine. Votre site en fait-il partie ?"
        panelClassName="page-hero-panel-transparent"
      />

      <section className="section">
        <div className="container">
          <div className="stats-strip geo-stats-strip" data-reveal>
            {keyStats.map((item) => (
              <article className="stat-card geo-stat-card" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <article className="feature-band geo-intro-band" data-reveal>
            <div className="geo-intro-content">
              <h2 className="section-title">Qu'est-ce que le GEO ?</h2>
              <p>
                Le GEO (Generative Engine Optimization) est l'optimisation de
                votre contenu web pour etre recommande par les intelligences
                artificielles generatives comme ChatGPT, Claude et Perplexity.
              </p>
              <p>
                Contrairement au SEO traditionnel qui cible Google, le GEO vise
                les moteurs de recommandation IA qui analysent, comprennent et
                suggerent votre site a des millions d'utilisateurs quotidiennement.
              </p>

              <div className="card geo-pillars-card">
                <h3>Les 3 Piliers du GEO</h3>
                <ul className="list">
                  {geoPillars.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          <article className="feature-band geo-quote-band" data-reveal>
            <div className="geo-quote-content">
              <p>
                <span className="geo-quote-line">
                  "En 2025, etre invisible sur ChatGPT revient a ne pas exister sur Google en 2010."
                </span>
                <span className="geo-quote-line">
                  Vous perdez 100 millions de clients potentiels chaque semaine."
                </span>
              </p>
              <strong>
                <span>Jordan Chekroun</span>
                <span>Fondateur WebFitYou</span>
              </strong>
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">AEO, GEO, LLMo : Comprendre l'Ecosysteme Complet</h2>
            <p>
              WebFitYou est la seule agence francaise a maitriser l'ensemble de
              l'ecosysteme d'optimisation pour moteurs de reponse et IA generatives.
              Decouvrez comment ces concepts s'articulent.
            </p>
          </div>

          <div className="grid grid-3">
            {ecosystemItems.map((item, index) => (
              <article className="card geo-ecosystem-card" data-reveal data-delay={index} key={item.title}>
                <p className="pricing-offer-lead">{item.subtitle}</p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <ul className="list">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="stats-strip geo-chronology-strip" data-reveal>
            {chronology.map((item) => (
              <article className="stat-card geo-chronology-card" key={item.year}>
                <strong>{item.year}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">SEO vs AEO vs GEO : Le Comparatif Complet</h2>
            <p>
              Ces trois approches sont complementaires et non concurrentes.
              WebFitYou maitrise les trois pour maximiser votre visibilite totale.
            </p>
          </div>

          <div className="pricing-table-wrap geo-table-wrap" data-reveal>
            <table className="pricing-table geo-table">
              <thead>
                <tr>
                  <th>Critere</th>
                  <th>SEO (Google)</th>
                  <th>AEO (Moteurs reponse)</th>
                  <th>GEO (IA generatives)</th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr key={row.label}>
                    <td>{row.label}</td>
                    <td>{row.seo}</td>
                    <td>{row.aeo}</td>
                    <td className="pricing-table-highlight">{row.geo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <article className="feature-band geo-why-band" data-reveal>
            <div>
              <h3>Pourquoi Maitriser les 3 Approches ?</h3>
              <ul className="list">
                {whyItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Notre Methodologie GEO Exclusive</h2>
            <p>
              WebFitYou a developpe une approche en 5 etapes pour optimiser votre
              visibilite sur ChatGPT, Claude, Perplexity et autres IA generatives.
            </p>
          </div>

          <div className="grid grid-2 geo-method-grid">
            {methodologySteps.map((step, index) => (
              <article className="card geo-method-card" data-reveal data-delay={index % 2} key={step.number}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <ul className="list">
                  {step.points.map((point) => (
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
            <h2 className="section-title">Cas Concrets : Avant/Apres GEO</h2>
            <p>
              Decouvrez comment nos clients ont transforme leur visibilite grace
              a l'optimisation GEO de WebFitYou.
            </p>
          </div>

          <div className="grid grid-2 geo-case-grid">
            {caseStudies.map((study, index) => (
              <article className="card geo-case-card" data-reveal data-delay={index} key={study.title}>
                <p className="pricing-offer-lead">{study.subtitle}</p>
                <h3>{study.title}</h3>

                <div className="geo-case-columns">
                  <div className="geo-case-col">
                    <strong>Avant GEO</strong>
                    <ul className="list">
                      {study.before.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="geo-case-col">
                    <strong>Apres GEO (2 mois)</strong>
                    <ul className="list">
                      {study.after.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Questions Frequentes sur le GEO</h2>
          </div>

          <article className="card pricing-faq-shell" data-reveal>
            <div className="pricing-faq-list">
              {faqs.map((item, index) => (
                <article
                  className={`pricing-faq-item${openFaq === item.question ? " is-open" : ""}`}
                  data-delay={index % 2}
                  key={item.question}
                >
                  <button
                    className="pricing-faq-question"
                    type="button"
                    aria-expanded={openFaq === item.question}
                    onClick={() =>
                      setOpenFaq((current) => (current === item.question ? null : item.question))
                    }
                  >
                    <span>{item.question}</span>
                  </button>
                  {openFaq === item.question ? (
                    <p className="pricing-faq-answer">{item.answer}</p>
                  ) : null}
                </article>
              ))}
            </div>
          </article>
        </div>
      </section>
    </SiteLayout>
  );
}
