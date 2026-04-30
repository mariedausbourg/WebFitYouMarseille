import { SiteLayout } from "../components/SiteLayout";
import { usePageMeta } from "../hooks/usePageMeta";

export function PrivacyPage() {
  usePageMeta(
    "Politique de confidentialite | WebFitYou Marseille",
    "Consultez la politique de confidentialite de WebFitYou Marseille."
  );

  return (
    <SiteLayout footerDescription="Les informations legales de WebFitYou sont disponibles en toute transparence.">
      <section className="section">
        <div className="container">
          <article className="card legal-page-card" data-reveal>
            <p className="eyebrow">Politique de confidentialite</p>
            <h1 className="section-title">Politique de confidentialite</h1>
            <p className="terms-modal-date">Derniere mise a jour : 7 mars 2026</p>

            <div className="terms-modal-section">
              <h3>1. Qui sommes-nous</h3>
              <p>
                WebFitYou est une agence digitale basee a Toulouse, France,
                specialisee dans la creation de sites web et le SEO par
                intelligence artificielle. Contact : webfityou@gmail.com -
                +33 6 38 22 98 04.
              </p>
            </div>

            <div className="terms-modal-section">
              <h3>2. Donnees collectees</h3>
              <p>Nous pouvons collecter les donnees suivantes :</p>
              <ul className="list">
                <li>Prenom et nom</li>
                <li>Adresse e-mail</li>
                <li>Numero de telephone</li>
                <li>URL de site web (pour l'audit SEO)</li>
                <li>Donnees de navigation via cookies (Google Analytics, GTM)</li>
              </ul>
            </div>

            <div className="terms-modal-section">
              <h3>3. Utilisation des donnees</h3>
              <ul className="list">
                <li>Repondre a vos demandes de contact et devis</li>
                <li>Envoi de notre newsletter (avec votre consentement)</li>
                <li>Amelioration de notre site via les statistiques de navigation</li>
                <li>Fourniture de nos services d'audit SEO</li>
              </ul>
            </div>

            <div className="terms-modal-section">
              <h3>4. Duree de conservation</h3>
              <p>
                Vos donnees sont conservees pendant 3 ans maximum apres votre
                dernier contact avec nous, sauf si vous demandez leur suppression avant.
              </p>
            </div>

            <div className="terms-modal-section">
              <h3>5. Vos droits (RGPD)</h3>
              <p>Conformement au RGPD, vous disposez des droits suivants :</p>
              <ul className="list">
                <li>Droit d'acces a vos donnees</li>
                <li>Droit de rectification</li>
                <li>Droit a l'effacement ("droit a l'oubli")</li>
                <li>Droit a la limitation du traitement</li>
                <li>Droit a la portabilite</li>
                <li>Droit d'opposition</li>
              </ul>
              <p>Pour exercer vos droits, contactez-nous a : webfityou@gmail.com</p>
            </div>

            <div className="terms-modal-section">
              <h3>6. Cookies</h3>
              <p>
                Nous utilisons des cookies a des fins d'analyse (Google Analytics)
                et de suivi publicitaire (Google Tag Manager). Vous pouvez gerer
                vos preferences via la banniere affichee lors de votre premiere visite.
              </p>
            </div>

            <div className="terms-modal-section">
              <h3>7. Contact</h3>
              <p>
                Pour toute question relative a cette politique : webfityou@gmail.com
              </p>
            </div>
          </article>
        </div>
      </section>
    </SiteLayout>
  );
}
