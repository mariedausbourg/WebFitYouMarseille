import { ReactNode, useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import logo from "../assets/logo-webfityou.webp";

type FooterLink = {
  href: string;
  label: string;
};

type NavItem =
  | FooterLink
  | {
      label: string;
      children: FooterLink[];
    };

type SiteLayoutProps = {
  children: ReactNode;
  footerDescription: string;
  footerLinks?: FooterLink[];
};

const navItems: NavItem[] = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  {
    label: "L'agence",
    children: [
      { href: "/agence/a-propos", label: "A propos" },
      { href: "/agence/marseille", label: "Votre Agence a Marseille" }
    ]
  },
  {
    label: "Referencement",
    children: [
      { href: "/referencement/seo", label: "SEO" },
      { href: "/referencement/geo", label: "GEO" },
      { href: "/referencement/google-ads", label: "Google Ads" },
      { href: "/referencement/meta-ads", label: "Meta Ads" },
      { href: "/referencement/leads", label: "Leads" }
    ]
  },
  { href: "/realisations", label: "Realisations" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

const defaultFooterLinks: FooterLink[] = [
  { href: "/services", label: "Services" },
  { href: "/tarifs", label: "Tarifs" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

export function SiteLayout({
  children,
  footerDescription: _footerDescription,
  footerLinks: _footerLinks = defaultFooterLinks
}: SiteLayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    const revealElements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealElements.forEach((element) => element.classList.add("reveal-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("reveal-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.18
      }
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
    };
  }, [location.pathname]);

  return (
    <div className="site-shell">
      <div className="site-background" aria-hidden="true">
        <div className="site-background-grid" />
        <div className="site-background-orb site-background-orb-primary" />
        <div className="site-background-orb site-background-orb-secondary" />
        <div className="site-background-orb site-background-orb-tertiary" />
        <div className="site-background-orb site-background-orb-quaternary" />
        <div className="site-background-grain" />
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" to="/">
            <span className="brand-mark">
              <img src={logo} alt="Logo WebFitYou" />
            </span>
            <span className="brand-text">
              <span>WebFitYou</span>
              <span>Agence digitale Marseille</span>
            </span>
          </Link>

          <button
            className={`menu-toggle${menuOpen ? " open" : ""}`}
            type="button"
            aria-label="Ouvrir le menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span className="sr-only">Menu</span>
            <span className="menu-toggle-bar" aria-hidden="true" />
            <span className="menu-toggle-bar" aria-hidden="true" />
            <span className="menu-toggle-bar" aria-hidden="true" />
          </button>

          <nav className={`nav-menu${menuOpen ? " open" : ""}`}>
            {navItems.map((item) => {
              if ("children" in item) {
                const isDropdownActive = item.children.some((child) =>
                  location.pathname.startsWith(child.href)
                );
                const isOpen = openDropdown === item.label;

                return (
                  <div
                    key={item.label}
                    className={`nav-dropdown${isOpen ? " open" : ""}${isDropdownActive ? " current" : ""}`}
                  >
                    <button
                      className={`nav-dropdown-trigger${isDropdownActive ? " current" : ""}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() =>
                        setOpenDropdown((current) =>
                          current === item.label ? null : item.label
                        )
                      }
                    >
                      {item.label}
                    </button>

                    <div className="nav-dropdown-menu">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.href}
                          to={child.href}
                          className={({ isActive }) =>
                            `nav-dropdown-link${isActive ? " current" : ""}`
                          }
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  end={item.href === "/"}
                  className={({ isActive }) => {
                    const classes = [];

                    if (item.href === "/contact") {
                      classes.push("button", "button-primary", "nav-cta");
                    }

                    if (isActive) {
                      classes.push("current");
                    }

                    return classes.join(" ");
                  }}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="site-main" key={location.pathname}>
        {children}
      </main>

      <footer className="site-footer">
        <div className="container footer-panel">
          <div className="footer-brand-block">
            <strong className="footer-brand-title">WebFitYou</strong>
            <p className="footer-copy">
              Votre marketing naturel. Cle en main.
              <br />
              Sans stress.
            </p>
          </div>

          <div className="footer-columns">
            <div className="footer-column">
              <h3>Referencement</h3>
              <div className="footer-links">
                <Link to="/referencement/seo">SEO</Link>
                <Link to="/referencement/geo">GEO</Link>
                <Link to="/referencement/google-ads">Google Ads</Link>
                <Link to="/referencement/meta-ads">Meta Ads</Link>
              </div>
            </div>

            <div className="footer-column">
              <h3>Services</h3>
              <div className="footer-links">
                <Link to="/services">Sites web cle-en-main</Link>
                <Link to="/referencement">SEO nouvelle generation par IA</Link>
                <Link to="/referencement/meta-ads">Reseaux sociaux</Link>
                <Link to="/services">Identite visuelle</Link>
              </div>
            </div>

            <div className="footer-column">
              <h3>Entreprise</h3>
              <div className="footer-links">
                <Link to="/agence/a-propos">A Propos</Link>
                <Link to="/agence/marseille">Votre Agence a Toulouse</Link>
                <Link to="/blog">Blog</Link>
                <Link to="/contact">Contact</Link>
              </div>
            </div>

            <div className="footer-column">
              <h3>Contact</h3>
              <div className="footer-links">
                <Link to="/contact">Contact</Link>
                <a href="mailto:webfityou@gmail.com">webfityou@gmail.com</a>
                <a href="tel:+33638229804">+33 6 38 22 98 04</a>
                <span>Toulouse, France</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <div className="footer-bottom-links">
            <Link to="/">Plan du site</Link>
            <Link to="/politique-confidentialite">Politique de confidentialite</Link>
            <Link to="/contact">Suppression des donnees</Link>
            <Link to="/conditions-service">Conditions de service</Link>
          </div>
          <p className="footer-bottom-copy">© 2025 WebFitYou. Tous droits reserves.</p>
        </div>
      </footer>
    </div>
  );
}
