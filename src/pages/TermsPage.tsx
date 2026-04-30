import { SiteLayout } from "../components/SiteLayout";
import { usePageMeta } from "../hooks/usePageMeta";

export function TermsPage() {
  usePageMeta(
    "Conditions de service | WebFitYou Marseille",
    "Consultez les conditions de service de WebFitYou Marseille."
  );

  return (
    <SiteLayout footerDescription="Les informations legales de WebFitYou sont disponibles en toute transparence.">
      <section className="section">
        <div className="container">
          <article className="card legal-page-card" data-reveal>
            <p className="eyebrow">Conditions de service</p>
            <h1 className="section-title">Conditions generales de service</h1>
            <p className="terms-modal-date">Derniere mise a jour : 7 mars 2026</p>

            <div className="terms-modal-section">
              <h3>1. Presentation</h3>
              <p>
                WebFitYou est une agence digitale basee a Toulouse, France
                (webfityou@gmail.com - +33 6 38 22 98 04). Les presentes
                conditions regissent l'ensemble des services fournis par
                WebFitYou a ses clients.
              </p>
            </div>

            <div className="terms-modal-section">
              <h3>2. Services proposes</h3>
              <p>WebFitYou propose les services suivants :</p>
              <ul className="list">
                <li>Creation de sites web professionnels</li>
                <li>Referencement naturel (SEO) par intelligence artificielle</li>
                <li>Gestion de campagnes Google Ads et Meta Ads</li>
                <li>Generation de leads</li>
                <li>Audit SEO et optimisation geographique</li>
              </ul>
            </div>
          </article>
        </div>
      </section>
    </SiteLayout>
  );
}
