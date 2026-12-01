import { createFileRoute } from "@tanstack/react-router";
import { ServicesSection, Methodology } from "@/components/site/editorial";
import { ContactBand } from "@/components/site/shell";
import { pageMeta } from "@/lib/studio";
export const Route = createFileRoute("/servicos")({
  head: () =>
    pageMeta(
      "Serviços de interiores",
      "Projetos de interiores, consultoria, personalização de imóveis na planta e planejamento residencial em São Carlos — SP.",
    ),
  component: Services,
});
function Services() {
  return (
    <>
      <section className="page-intro fade-in">
        <span className="eyebrow text-primary">O que fazemos</span>
        <h1 className="page-title">
          Seu espaço, pensado
          <br />
          para a sua vida.
        </h1>
        <p className="body-copy">
          Do primeiro desenho às escolhas que transformam o cotidiano, um olhar cuidadoso para cada
          etapa e cada necessidade.
        </p>
      </section>
      <ServicesSection expanded />
      <Methodology />
      <ContactBand />
    </>
  );
}
