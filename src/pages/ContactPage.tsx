import { FormEvent } from "react";
import { Link } from "react-router-dom";
import { PageHero } from "../components/PageHero";
import { SiteLayout } from "../components/SiteLayout";
import { usePageMeta } from "../hooks/usePageMeta";

function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
}

export function ContactPage() {
  usePageMeta(
    "Contact | WebFitYou Marseille",
    "Contactez WebFitYou Marseille pour parler de votre site web, de votre referencement ou de votre strategie digitale."
  );

  return (
    <SiteLayout footerDescription="Une page contact simple, rassurante et prete a etre connectee a votre formulaire reel.">
      <PageHero
        title={
          <>
            Parlons de votre <span className="inline-highlight">projet</span>
          </>
        }
        description="Un premier echange permet d'identifier vos objectifs, le niveau de maturite du projet et la meilleure facon de construire une presence digitale utile."
        panelClassName="page-hero-panel-transparent"
      >
        <div className="hero-actions services-hero-actions">
          <Link className="button button-secondary pricing-contact-style" to="/tarifs">
            Voir les tarifs
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-card contact-form-card" data-reveal>
            <p className="contact-card-lead">Formulaire de contact</p>
            <h2 className="contact-card-title">Parlez-nous de votre projet</h2>
            <p className="contact-card-copy">
              Site web, SEO, GEO, Ads, refonte ou automatisation : expliquez
              votre besoin en quelques lignes, nous revenons vers vous avec une
              reponse claire.
            </p>

            <form className="contact-form" onSubmit={handleSubmit}>
              <label>
                Nom
                <input type="text" name="name" placeholder="Votre nom" />
              </label>
              <label>
                Email
                <input type="email" name="email" placeholder="vous@entreprise.fr" />
              </label>
              <label>
                Projet
                <input type="text" name="project" placeholder="Site vitrine, SEO, refonte..." />
              </label>
              <label>
                Message
                <textarea
                  name="message"
                  placeholder="Expliquez votre besoin en quelques lignes."
                />
              </label>
              <button className="button button-secondary pricing-contact-style" type="submit">
                Envoyer la demande
              </button>
            </form>
          </div>

          <div className="grid contact-side-grid">
            <article className="contact-card" data-reveal data-delay={1}>
              <p className="contact-card-lead">Contact direct</p>
              <h3>WebFitYou Marseille</h3>
              <p>
                Accompagnement digital pour entreprises, independants et marques
                locales.
              </p>
              <p className="contact-highlight">webfityou@gmail.com</p>
              <p className="contact-highlight">+33 6 38 22 98 04</p>
              <p className="contact-highlight">320 avenue du prado 13008 Marseille</p>
            </article>

            <article className="contact-card" data-reveal data-delay={2}>
              <p className="contact-card-lead">Ce que nous cadrons ensemble</p>
              <h3>Ce que nous cadrons ensemble</h3>
              <ul className="list">
                <li>Vos objectifs a court terme</li>
                <li>Le type de site ou d'accompagnement attendu</li>
                <li>Le planning et les priorites business</li>
              </ul>
            </article>

          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
