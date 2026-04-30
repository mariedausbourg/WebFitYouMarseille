import { ReactNode } from "react";

type PageHeroProps = {
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
  panelClassName?: string;
};

export function PageHero({
  title,
  description,
  children,
  panelClassName = ""
}: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className={`page-hero-panel ${panelClassName}`.trim()}>
          <h1>{title}</h1>
          <p>{description}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
