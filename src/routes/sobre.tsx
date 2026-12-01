import { createFileRoute } from "@tanstack/react-router";
import { ContactBand } from "@/components/site/shell";
import { Methodology } from "@/components/site/editorial";
import { images, pageMeta } from "@/lib/studio";
export const Route = createFileRoute("/sobre")({
  head: () =>
    pageMeta(
      "Sobre o estúdio",
      "Conheça a essência da BÔSIN: interiores com identidade, conforto e autenticidade, inspirados na brasilidade contemporânea.",
    ),
  component: About,
});
function About() {
  return (
    <>
      <section className="page-intro fade-in">
        <span className="eyebrow text-primary">Essência BÔSIN</span>
        <h1 className="page-title">
          O seu jeito de viver.
          <br />O nosso ponto de partida.
        </h1>
        <div className="body-copy">
          <p>
            A BÔSIN é um estúdio de design de interiores em São Carlos, SP. Nosso olhar nasce da
            escuta e se constrói no encontro entre a identidade de cada pessoa e as possibilidades
            de cada espaço.
          </p>
        </div>
      </section>
      <img
        src={images.dining}
        alt="Estudo conceitual de jantar com mobiliário de madeira e luz natural"
        className="about-image"
        width="1122"
        height="1402"
      />
      <p className="image-note">
        Imagem conceitual gerada por IA · Não representa projeto executado
      </p>
      <section className="section section-intro">
        <span className="eyebrow text-primary">Interiores com bossa</span>
        <div>
          <h2>
            Natural na essência.
            <br />
            Autêntico em cada escolha.
          </h2>
          <div className="body-copy">
            <p>
              Mais do que compor ambientes, buscamos criar relações entre espaço e vida. Valorizamos
              a iluminação natural, a beleza dos materiais e o conforto que se percebe no cotidiano.
            </p>
            <p>
              A brasilidade contemporânea inspira nosso olhar: formas que acolhem, texturas que
              convidam ao toque e uma sofisticação que não precisa fazer ruído. Cada escolha tem um
              propósito. Cada espaço, uma identidade.
            </p>
          </div>
        </div>
      </section>
      <Methodology />
      <ContactBand />
    </>
  );
}
