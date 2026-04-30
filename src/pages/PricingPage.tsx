import { useState } from "react";
import { Link } from "react-router-dom";
import { SiteLayout } from "../components/SiteLayout";
import { usePageMeta } from "../hooks/usePageMeta";

const pricingOptions = [
  {
    title: "Detention Exclusive",
    lead: "Propriete Totale",
    price: "Sur devis",
    text: "Devenez proprietaire de votre infrastructure digitale. Une solution sur-mesure pour une independance totale.",
    points: [
      "Propriete totale du code & site",
      "Design sur-mesure unique",
      "Simulateur de configuration",
      "Livraison cle-en-main",
      "Maintenance optionnelle",
      "Formation outils incluse"
    ],
    cta: "Obtenir le devis",
    href: "/contact"
  },
  {
    title: "WebFitYou ONE",
    lead: "Meilleur Rapport Qualite/Prix",
    price: "499€",
    suffix: "/mois",
    note: "HT",
    text: "On casse les prix, pas la qualite. Une agence complete pour le prix d'un cafe par jour. La serenite absolue pour votre croissance.",
    points: [
      "Tout l'ecosysteme WebFitYou",
      "Consultant dedie & Appels mensuels",
      "Formation IA personnalisee",
      "Identite visuelle complete",
      "Reseaux sociaux (2 plateformes)",
      "Support telephonique prioritaire",
      "Revisions & Evolutions illimitees",
      "+ Tout l'ecosysteme inclut"
    ],
    cta: "Commencer maintenant",
    href: "/contact",
    featured: true
  }
];

const pricingAdvantages = [
  {
    title: "Intelligence Artificielle",
    text: "L'intelligence artificielle automatise 70% du travail. Resultat : des tarifs 5x plus accessibles."
  },
  {
    title: "Rapidité Extrême",
    text: "7 jours au lieu de 8 semaines. Une methodologie eprouvee sur 500+ projets."
  },
  {
    title: "Excellence Scalable",
    text: "Infrastructure cloud moderne. Plusieurs projets sans compromis sur la qualite."
  }
];

const pricingInclusions = [
  {
    number: "1",
    title: "Site Web Professionnel",
    points: [
      "Design moderne et responsive (mobile, tablette, desktop)",
      "Architecture optimisee pour la conversion",
      "Formulaires de contact intelligents",
      "Integration Google Maps et reseaux sociaux",
      "Certificat SSL (HTTPS) inclus",
      "Hebergement ultra-rapide sur infrastructure cloud"
    ]
  },
  {
    number: "2",
    title: "SEO Automatise par IA",
    points: [
      "Optimisation technique complete (vitesse, structure)",
      "Redaction de contenu SEO par IA avec validation humaine",
      "Balises meta et donnees structurees Schema.org",
      "Sitemap XML automatique",
      "Optimisation images et performances",
      "Indexation Google acceleree"
    ]
  },
  {
    number: "3",
    title: "GEO (Nouveaute 2026)",
    points: [
      "Optimisation pour ChatGPT, Claude, Perplexity",
      "Structuration contenu pour moteurs IA",
      "FAQ optimisee pour citations IA",
      "Monitoring visibilite sur IA generatives",
      "Rapports mensuels positionnement GEO",
      "Ajustements contenu bases sur performances IA"
    ]
  },
  {
    number: "4",
    title: "Support & Accompagnement",
    points: [
      "Expert dedie a votre projet",
      "Reponse garantie < 24h, 7j/7",
      "Appels mensuels de suivi (formule ONE)",
      "Formation a la gestion de votre site",
      "Conseils strategiques personnalises",
      "Hotline technique prioritaire"
    ]
  },
  {
    number: "5",
    title: "Evolutions & Maintenance",
    points: [
      "Revisions et modifications illimitees (ONE)",
      "Mises a jour securite automatiques",
      "Sauvegardes quotidiennes automatiques",
      "Monitoring uptime 24/7",
      "Corrections bugs en moins de 48h",
      "Ajout de nouvelles fonctionnalites possibles"
    ]
  },
  {
    number: "6",
    title: "Analytics & Reporting",
    points: [
      "Configuration Google Analytics 4 complete",
      "Tableau de bord performance temps reel",
      "Rapports mensuels detailles (trafic, conversions)",
      "Recommandations d'optimisation",
      "Suivi positionnement mots-cles",
      "Analyse comportement utilisateurs"
    ]
  }
];

const pricingComparisonRows = [
  {
    label: "Optimisation SEO via IA",
    one: "INCLUS",
    agency: "Souvent en option",
    internal: "Necessite expert"
  },
  {
    label: "Visibilité GEO (ChatGPT/Claude/Perplexity)",
    one: "INCLUS",
    agency: "Rarement maitrise",
    internal: "Formation requise"
  },
  {
    label: "Gestion Campagnes SEA/SMA",
    one: "INCLUS",
    agency: "Frais de gestion %",
    internal: "Cout additionnel"
  },
  {
    label: "Révisions & Évolutions illimitées",
    one: "INCLUS",
    agency: "Facture a l'heure",
    internal: "Temps limite"
  },
  {
    label: "Consultant dédié & Appels mensuels",
    one: "INCLUS",
    agency: "Multi-projets",
    internal: "Poste a 4000€+"
  },
  {
    label: "Rédaction de contenu SEO/IA",
    one: "INCLUS",
    agency: "Facture a l'article",
    internal: "Salaire plein temps"
  },
  {
    label: "Coût Mensuel",
    one: "499€ HT",
    agency: "2500€ - 5000€",
    internal: "4000€+ (Salaire)"
  }
];

const pricingTestimonials = [
  {
    quote:
      "J'ai ete bluffee par le rapport qualite-prix. Mon site d'avocate est magnifique, optimise SEO, et deja en premiere page Google en quelques semaines. Tout ca pour un tarif qui defie toute concurrence. Le service est irreprochable du debut a la fin.",
    author: "Laura Baron",
    role: "Avocate en dommage corporel"
  },
  {
    quote:
      "WebFitYou a cree notre site e-commerce en 7 jours avec un resultat moderne et professionnel. Le prix est incroyable compare aux devis recus ailleurs (3x moins cher !). Jordan est toujours disponible et reactif. Je recommande sans hesiter !",
    author: "Yad-lashlouhim",
    role: "E-commerce"
  },
  {
    quote:
      "Le meilleur investissement pour mon activite ! Site superbe, optimisation SEO qui marche vraiment (numero 2 sur ChatGPT !), et un tarif bien inferieur a la concurrence. L'equipe est au top. Grand BRAVO !",
    author: "La Villa Esthetique",
    role: "Medecine Esthetique Toulouse"
  },
  {
    quote:
      "Jordan a multiplie mon trafic par 4 en quelques semaines avec son SEO automatise. Le rapport qualite-prix est imbattable. Ultra reactif, expert, et surtout des resultats concrets rapidement. Je recommande !",
    author: "Raphael Hassid",
    role: "Consultant Digital"
  }
];

const pricingFaqs = [
  {
    question: "Puis-je changer de plan a tout moment ?",
    answer:
      "Oui, vous pouvez passer a un plan superieur ou inferieur a tout moment. Les changements prennent effet immediatement."
  },
  {
    question: "Y a-t-il des frais caches ?",
    answer:
      "Non, nos tarifs sont 100% transparents. Le prix affiche inclut tout : hebergement, support, mises a jour et maintenance."
  },
  {
    question: "Que se passe-t-il si je ne suis pas satisfait ?",
    answer:
      "Nous offrons une garantie satisfait ou rembourse de 30 jours. Sans questions posees."
  },
  {
    question: "Les mises a jour sont-elles incluses ?",
    answer:
      "Oui, toutes les mises a jour de securite, ameliorations et nouvelles fonctionnalites sont incluses dans votre abonnement."
  }
];

export function PricingPage() {
  const [openFaq, setOpenFaq] = useState<string | null>(pricingFaqs[0]?.question ?? null);

  usePageMeta(
    "Tarifs | WebFitYou Marseille",
    "L'excellence a prix casse : des offres WebFitYou concues pour transformer votre entreprise sans compromis."
  );

  return (
    <SiteLayout footerDescription="Des offres pensees pour maximiser votre croissance sans sacrifier la qualite.">
      <section className="page-hero pricing-hero">
        <div className="container">
          <div className="section-intro section-intro-centered pricing-intro" data-reveal>
            <h1 className="section-title pricing-main-title">
              L'Excellence à <span className="inline-highlight">Prix Cassé</span>
            </h1>
            <p>Transformez votre entreprise sans compromis ni limite.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <article className="card pricing-shell" data-reveal>
            <div className="grid grid-2 pricing-shell-grid">
              {pricingOptions.map((option, index) => (
                <article
                  className={`pricing-card pricing-offer-card${option.featured ? " featured" : ""}`}
                  data-delay={index}
                  key={option.title}
                >
                  <div className="pricing-offer-head">
                    <p className="pricing-offer-lead">{option.lead}</p>
                    <h2>{option.title}</h2>
                  </div>

                  <div className="pricing-offer-price">
                    <strong>{option.price}</strong>
                    {option.suffix ? <span>{option.suffix}</span> : null}
                    {option.note ? <small>{option.note}</small> : null}
                  </div>

                  <p>{option.text}</p>

                  <ul className="list">
                    {option.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <Link
                    className={`button ${option.featured ? "button-primary pricing-contact-style" : "button-secondary"} pricing-offer-cta`}
                    to={option.href}
                  >
                    {option.cta}
                  </Link>
                </article>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">
              Comment proposons-nous des tarifs aussi <span className="inline-highlight">compétitifs</span> ?
            </h2>
            <p>Découvrez notre secret : l'intelligence artificielle au service de votre projet</p>
          </div>

          <div className="grid grid-3" data-reveal>
            {pricingAdvantages.map((item, index) => (
              <article className="card pricing-advantage-card" data-delay={index} key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cases-clients-note pricing-proof-note" data-reveal>
            <p className="pricing-proof-strong">75% d'economies. Zero compromis.</p>
            <p>500+ clients. Meme excellence. Prix revolutionnaires.</p>
            <Link className="cases-clients-link" to="/realisations">
              Voir nos realisations
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Tout ce que vous obtenez avec WebFitYou</h2>
            <p>Une solution complete de A a Z pour votre presence digitale. Aucun frais cache.</p>
          </div>

          <div className="grid grid-3 pricing-inclusions-grid" data-reveal>
            {pricingInclusions.map((item, index) => (
              <article className="card pricing-inclusion-card" data-delay={index % 3} key={item.number}>
                <span className="pricing-inclusion-number">{item.number}</span>
                <h3>{item.title}</h3>
                <ul className="list">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <article className="feature-band pricing-bonus-band" data-reveal>
            <div>
              <h3>Et ce n'est pas tout !</h3>
              <p>
                Chaque projet beneficie egalement de : Google My Business optimise,
                profil LinkedIn entreprise, kit de communication (cartes de visite
                digitales), et acces a notre reseau de partenaires (photographes,
                redacteurs, designers).
              </p>
            </div>

            <div>
              <Link className="button button-primary pricing-contact-style" to="/contact">
                Je veux tout ca pour mon projet
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">La Concurrence vs WebFitYou</h2>
            <p>
              Nous utilisons l'IA pour automatiser les taches repetitives, nous
              permettant de vous offrir une expertise premium a une fraction du
              cout traditionnel.
            </p>
          </div>

          <div className="pricing-table-wrap card" data-reveal>
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Services Inclus</th>
                  <th>WebFitYou ONE</th>
                  <th>Agence Traditionnelle</th>
                  <th>Équipe Interne</th>
                </tr>
              </thead>
              <tbody>
                {pricingComparisonRows.map((row) => (
                  <tr key={row.label}>
                    <td>{row.label}</td>
                    <td className="pricing-table-highlight">{row.one}</td>
                    <td>{row.agency}</td>
                    <td>{row.internal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Ils ont choisi WebFitYou pour leur presence digitale</h2>
            <p>
              Plus de 500 entreprises nous font confiance. Voici ce qu'ils
              disent de nos tarifs et notre service.
            </p>
          </div>

          <div className="grid grid-2 pricing-testimonials-grid">
            {pricingTestimonials.map((testimonial, index) => (
              <article className="card pricing-testimonial-card" data-reveal data-delay={index % 2} key={testimonial.author}>
                <div className="pricing-testimonial-stars" aria-label="5 etoiles">
                  <span aria-hidden="true">★</span>
                  <span aria-hidden="true">★</span>
                  <span aria-hidden="true">★</span>
                  <span aria-hidden="true">★</span>
                  <span aria-hidden="true">★</span>
                </div>
                <p className="pricing-testimonial-quote">"{testimonial.quote}"</p>
                <div className="pricing-testimonial-meta">
                  <strong>{testimonial.author}</strong>
                  <span>{testimonial.role}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="pricing-testimonials-cta" data-reveal>
            <Link className="button button-primary pricing-contact-style" to="/realisations">
              Voir tous les temoignages
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Questions Frequentes</h2>
            <p>
              Toutes les reponses a vos questions sur nos tarifs et nos
              services
            </p>
          </div>

          <article className="card pricing-faq-shell" data-reveal>
            <div className="pricing-faq-list">
              {pricingFaqs.map((item, index) => (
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
