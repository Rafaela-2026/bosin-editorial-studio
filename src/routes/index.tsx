import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactBand } from "@/components/site/shell";
import { ProjectGallery, ServicesSection } from "@/components/site/editorial";
import { images, pageMeta } from "@/lib/studio";
export const Route = createFileRoute("/")({
  head: () =>
    pageMeta(
      "Interiores com bossa",
      "BÔSIN, estúdio de design de interiores em São Carlos — SP. Espaços que traduzem o seu jeito de viver, com identidade, conforto e autenticidade.",
    ),
  component: Index,
});
function Index() {
  return (
    <>
      <section className="hero">
        <img
          src={images.living}
          alt="Interior conceitual brasileiro com madeira natural, sofá de linho e luz do jardim"
          className="hero-image"
          fetchPriority="high"
          width="1672"
          height="940"
        />
        <div className="hero-content fade-in">
          <span className="eyebrow">Design de interiores · São Carlos, SP</span>
          <h1>
            Interiores
            <br />
            com <em>bossa.</em>
          </h1>
          <div className="hero-subline">
            <p>Espaços que traduzem o seu jeito de viver.</p>
            <Button asChild variant="hero">
              <Link to="/projetos">
                Explore nosso olhar <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <p className="hero-credit">Imagem conceitual gerada por IA · Projeto não executado</p>
      </section>
      <section className="section section-intro">
        <span className="eyebrow">Essência BÔSIN</span>
        <div>
          <h2>
            Uma casa tem que fazer sentido.
            <br />
            E, antes de tudo, sentir.
          </h2>
          <div className="body-copy">
            <p>
              Acreditamos em espaços que acolhem histórias, respeitam a rotina e revelam a
              personalidade de quem vive neles. Com sensibilidade e intenção, transformamos o seu
              jeito de viver em interiores.
            </p>
          </div>
          <Button variant="editorial" asChild>
            <Link to="/sobre">
              Conheça a BÔSIN <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="section bg-muted">
        <div className="section-heading">
          <div>
            <span className="eyebrow text-primary">Nosso olhar em espaços</span>
            <h2>Materialidade. Luz. Vida.</h2>
          </div>
          <Button variant="editorial" asChild>
            <Link to="/projetos">
              Ver todos os estudos <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <ProjectGallery />
      </section>
      <ServicesSection />
      <ContactBand />
    </>
  );
}
