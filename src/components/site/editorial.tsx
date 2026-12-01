import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { methodology, projects, services } from "@/lib/studio";

export function ProjectGallery({ all = false }: Readonly<{ all?: boolean }>): ReactElement {
  const visible = all ? projects : projects.slice(0, 2);
  return (
    <>
      <div className="project-grid">
        {visible.map((project) => (
          <Link
            key={project.slug}
            to="/projetos/$slug"
            params={{ slug: project.slug }}
            className="project-item"
          >
            <div className="project-image-frame">
              <img
                className="project-image"
                src={project.image}
                alt={project.alt}
                loading="lazy"
                width="1200"
                height="1050"
              />
            </div>
            <div className="project-caption">
              <div>
                <h3>{project.title}</h3>
                <p>{project.category}</p>
                <p>Imagem conceitual · Não executado</p>
              </div>
              <ArrowUpRight size={21} aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
      <p className="project-disclaimer">
        Estudos visuais e imagens geradas por IA para apresentar a linguagem do estúdio. Não
        representam projetos executados pela BÔSIN.
      </p>
    </>
  );
}
export function ServicesSection({
  expanded = false,
}: Readonly<{ expanded?: boolean }>): ReactElement {
  return (
    <section className="section services-band">
      <div className="section-intro">
        <div>
          <span className="eyebrow">O que fazemos</span>
          <h2 className="mt-6">
            Um olhar sensível.
            <br />
            Muitas possibilidades.
          </h2>
          {!expanded && (
            <Button variant="hero" asChild className="mt-8">
              <Link to="/servicos">
                Conheça nossos serviços <ArrowUpRight />
              </Link>
            </Button>
          )}
        </div>
        <div className="service-list">
          {services.map((service, index) => (
            <div className="service-row" key={service.title}>
              <span className="service-number">0{index + 1}</span>
              <div>
                <h3>{service.title}</h3>
                {expanded && <p>{service.description}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Methodology(): ReactElement {
  return (
    <section className="section">
      <span className="eyebrow text-primary">Nosso processo</span>
      <h2 className="mt-5">Do primeiro encontro ao último detalhe.</h2>
      <div className="method-grid">
        {methodology.map((step, index) => (
          <div className="method-step" key={step.title}>
            <span>0{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
