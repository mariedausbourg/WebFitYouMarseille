import { PageHero } from "../components/PageHero";
import { SiteLayout } from "../components/SiteLayout";
import { usePageMeta } from "../hooks/usePageMeta";

const articles = [
  {
    category: "SEO local",
    duration: "6 min",
    title: "Comment structurer un site vitrine pour mieux ressortir localement",
    text: "Les pages essentielles, les zones de confiance et les contenus a prevoir pour gagner en lisibilite sans surcharger le visiteur."
  },
  {
    category: "Conversion",
    duration: "4 min",
    title: "Pourquoi un beau site ne suffit pas sans message clair",
    text: "Un rappel des erreurs les plus frequentes dans les sites de services et des corrections simples qui changent la perception."
  },
  {
    category: "Strategie",
    duration: "7 min",
    title: "Quand refondre son site plutot que l'ajuster par petites touches",
    text: "Les signaux qui montrent qu'il faut revoir la structure d'ensemble plutot que corriger seulement la surface."
  }
];

const [featuredArticle, ...secondaryArticles] = articles;

export function BlogPage() {
  usePageMeta(
    "Blog | WebFitYou Marseille",
    "Le blog WebFitYou Marseille partage des conseils autour des sites web, du referencement, de la conversion et de la presence digitale."
  );

  return (
    <SiteLayout footerDescription="Des contenus clairs pour mieux comprendre ce qui rend un site visible, credible et performant.">
      <PageHero
        title={
          <>
            Blog & <span className="inline-highlight">Ressources</span>
          </>
        }
        description="Des articles utiles pour mieux penser votre site web, votre referencement et votre presence digitale avec une approche claire, concrete et orientee resultats."
        panelClassName="page-hero-panel-transparent"
      />

      <section className="section">
        <div className="container">
          <div className="section-intro section-intro-centered" data-reveal>
            <h2 className="section-title">Articles a la une</h2>
            <p>
              Une selection de contenus pour mieux comprendre ce qui fait la
              difference entre un simple site en ligne et un vrai outil de
              croissance.
            </p>
          </div>

          <article className="article-card blog-featured-article" data-reveal>
            <div className="article-meta">
              <span>{featuredArticle.category}</span>
              <span>{featuredArticle.duration}</span>
            </div>
            <h3>{featuredArticle.title}</h3>
            <p>{featuredArticle.text}</p>
          </article>

          <div className="grid grid-2 blog-secondary-grid">
            {secondaryArticles.map((article, index) => (
              <article className="article-card" data-reveal data-delay={index + 1} key={article.title}>
                <div className="article-meta">
                  <span>{article.category}</span>
                  <span>{article.duration}</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
