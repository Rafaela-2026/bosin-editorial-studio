import { createFileRoute } from "@tanstack/react-router";
import { ProjectGallery } from "@/components/site/editorial";
import { ContactBand } from "@/components/site/shell";
import { pageMeta } from "@/lib/studio";
export const Route = createFileRoute("/projetos/")({
  head: () =>
    pageMeta(
      "Projetos e estudos conceituais",
      "Explore estudos conceituais de interiores da BÔSIN: materialidade, luz natural e design brasileiro. Imagens ilustrativas, sem projetos executados.",
    ),
  component: Projects,
});
function Projects() {
  return (
    <>
      <section className="page-intro fade-in">
        <span className="eyebrow text-primary">Nosso olhar</span>
        <h1 className="page-title">
          Espaços com intenção.
          <br />
          Detalhes com identidade.
        </h1>
        <p className="body-copy">
          Uma coleção de estudos conceituais que expressa a linguagem da BÔSIN. Possibilidades de
          morar, sentir e pertencer.
        </p>
      </section>
      <section className="section pt-4">
        <ProjectGallery all />
      </section>
      <ContactBand />
    </>
  );
}
