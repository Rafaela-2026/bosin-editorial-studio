import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactBand } from "@/components/site/shell";
import { pageMeta, projects } from "@/lib/studio";
export const Route = createFileRoute("/projetos/$slug")({
  loader: ({ params }) => {
    const project = projects.find((entry) => entry.slug === params.slug);
    if (project === undefined) {
      throw notFound();
    }
    return project;
  },
  head: ({ loaderData }) =>
    pageMeta(
      loaderData?.title ?? "Estudo indisponível",
      loaderData?.description ?? "Estudos conceituais de interiores BÔSIN.",
    ),
  component: ProjectDetail,
});
function ProjectDetail() {
  const project = Route.useLoaderData();
  return (
    <>
      <section className="page-intro fade-in">
        <Button variant="editorial" asChild>
          <Link to="/projetos">
            <ArrowLeft /> Todos os estudos
          </Link>
        </Button>
        <h1 className="page-title">{project.title}</h1>
        <div className="detail-facts">
          <div>
            <span className="eyebrow text-primary">Natureza</span>
            <p>Estudo conceitual · Não executado</p>
          </div>
          <div>
            <span className="eyebrow text-primary">Materialidade</span>
            <p>{project.materials}</p>
          </div>
        </div>
      </section>
      <img
        src={project.image}
        alt={project.alt}
        className="detail-cover"
        width="1448"
        height="1086"
      />
      <p className="image-note">
        Imagem conceitual gerada por IA · Não representa projeto executado pela BÔSIN
      </p>
      <section className="section section-intro">
        <span className="eyebrow text-primary">A intenção do espaço</span>
        <div>
          <h2>Entre o sentir e o morar.</h2>
          <p className="body-copy mt-6">{project.description}</p>
        </div>
      </section>
      <ContactBand />
    </>
  );
}
