import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { BrandMark, brandProposals } from "@/components/site/brand-marks";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/studio";

type LightInkMode = "wine" | "deep-blue";
type DarkSurfaceMode = "alternating" | "deep-blue" | "wine";

export const Route = createFileRoute("/estudo-marca")({
  head: () =>
    pageMeta(
      "Estudo experimental de marca",
      "Exploração tipográfica de seis propostas de logotipo para a BÔSIN, inspiradas no modernismo brasileiro e na sofisticação editorial.",
    ),
  component: BrandStudyPage,
});

function resolveDarkSurface(
  mode: DarkSurfaceMode,
  fallback: "deep-blue" | "wine",
): "deep-blue" | "wine" {
  if (mode === "alternating") {
    return fallback;
  }
  return mode;
}

function BrandStudyPage(): ReactElement {
  const [lightInk, setLightInk] = useState<LightInkMode>("wine");
  const [darkSurface, setDarkSurface] = useState<DarkSurfaceMode>("alternating");

  return (
    <>
      <section className="page-intro fade-in">
        <span className="eyebrow text-primary">
          Estudo experimental · Identidade tipográfica
        </span>
        <h1 className="page-title">
          Seis caminhos para
          <br />a assinatura BÔSIN.
        </h1>
        <div className="body-copy">
          <p>
            Esta página reúne seis direções tipográficas experimentais inspiradas no modernismo
            brasileiro e no design editorial contemporâneo. Todas priorizam letras retas com curvas
            pontuais, explorando variações de peso, espaçamento, proporção e desenho do acento
            circunflexo na paleta original do estúdio.
          </p>
        </div>

        <div className="brand-study-toolbar" aria-label="Controles de visualização cromática">
          <div className="brand-study-control">
            <span className="eyebrow">Tinta no fundo claro (off-white)</span>
            <div className="brand-study-pills" role="group" aria-label="Tinta no fundo claro">
              <button
                type="button"
                className={`brand-study-pill${lightInk === "wine" ? " is-active" : ""}`}
                aria-pressed={lightInk === "wine"}
                onClick={() => {
                  setLightInk("wine");
                }}
              >
                <span className="brand-study-swatch is-wine" aria-hidden="true" />
                Vinho
              </button>
              <button
                type="button"
                className={`brand-study-pill${lightInk === "deep-blue" ? " is-active" : ""}`}
                aria-pressed={lightInk === "deep-blue"}
                onClick={() => {
                  setLightInk("deep-blue");
                }}
              >
                <span className="brand-study-swatch is-blue" aria-hidden="true" />
                Azul profundo
              </button>
            </div>
          </div>

          <div className="brand-study-control">
            <span className="eyebrow">Base do fundo escuro</span>
            <div className="brand-study-pills" role="group" aria-label="Base do fundo escuro">
              <button
                type="button"
                className={`brand-study-pill${darkSurface === "alternating" ? " is-active" : ""}`}
                aria-pressed={darkSurface === "alternating"}
                onClick={() => {
                  setDarkSurface("alternating");
                }}
              >
                Alternado (Azul &amp; Vinho)
              </button>
              <button
                type="button"
                className={`brand-study-pill${darkSurface === "deep-blue" ? " is-active" : ""}`}
                aria-pressed={darkSurface === "deep-blue"}
                onClick={() => {
                  setDarkSurface("deep-blue");
                }}
              >
                <span className="brand-study-swatch is-blue" aria-hidden="true" />
                Azul profundo
              </button>
              <button
                type="button"
                className={`brand-study-pill${darkSurface === "wine" ? " is-active" : ""}`}
                aria-pressed={darkSurface === "wine"}
                onClick={() => {
                  setDarkSurface("wine");
                }}
              >
                <span className="brand-study-swatch is-wine" aria-hidden="true" />
                Vinho
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="brand-study-list" aria-label="Propostas tipográficas">
        {brandProposals.map((proposal) => {
          const activeDark = resolveDarkSurface(darkSurface, proposal.defaultDarkSurface);
          const lightInkClass = lightInk === "wine" ? "is-ink-wine" : "is-ink-blue";
          const darkSurfaceClass = activeDark === "deep-blue" ? "is-surface-blue" : "is-surface-wine";
          const darkLabel = activeDark === "deep-blue" ? "Azul profundo" : "Vinho";
          const lightLabel = lightInk === "wine" ? "Vinho sobre off-white" : "Azul profundo sobre off-white";

          return (
            <article key={proposal.id} className="brand-proposal">
              <div className="brand-proposal-header">
                <div className="brand-proposal-title-group">
                  <span className="brand-proposal-number" aria-hidden="true">
                    {proposal.id}
                  </span>
                  <div>
                    <span className="eyebrow text-primary">Proposta {proposal.id}</span>
                    <h2>{proposal.name}</h2>
                    <p className="brand-proposal-subtitle">{proposal.subtitle}</p>
                  </div>
                </div>
                <div className="brand-proposal-copy">
                  <p>{proposal.concept}</p>
                  <dl className="brand-proposal-specs">
                    <div>
                      <dt>Peso</dt>
                      <dd>{proposal.specs.weight}</dd>
                    </div>
                    <div>
                      <dt>Espaçamento</dt>
                      <dd>{proposal.specs.tracking}</dd>
                    </div>
                    <div>
                      <dt>Proporção</dt>
                      <dd>{proposal.specs.proportion}</dd>
                    </div>
                    <div>
                      <dt>Circunflexo</dt>
                      <dd>{proposal.specs.circumflex}</dd>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="brand-specimen-grid">
                <div className={`brand-specimen is-surface-light ${lightInkClass}`}>
                  <div className="brand-specimen-meta">
                    <span className="eyebrow">Fundo claro · Off-white</span>
                    <span className="brand-specimen-note">{lightLabel}</span>
                  </div>
                  <div className="brand-specimen-stage">
                    <div className="brand-specimen-horizontal">
                      <span className="brand-specimen-tag">Horizontal</span>
                      <BrandMark
                        id={proposal.id}
                        variant="horizontal"
                        className="brand-mark-svg is-horizontal"
                      />
                    </div>
                    <div className="brand-specimen-compact">
                      <span className="brand-specimen-tag">Compacta</span>
                      <BrandMark
                        id={proposal.id}
                        variant="compact"
                        className="brand-mark-svg is-compact"
                      />
                    </div>
                  </div>
                </div>

                <div className={`brand-specimen ${darkSurfaceClass}`}>
                  <div className="brand-specimen-meta">
                    <span className="eyebrow">Fundo escuro · {darkLabel}</span>
                    <span className="brand-specimen-note">Off-white sobre {darkLabel.toLowerCase()}</span>
                  </div>
                  <div className="brand-specimen-stage">
                    <div className="brand-specimen-horizontal">
                      <span className="brand-specimen-tag">Horizontal</span>
                      <BrandMark
                        id={proposal.id}
                        variant="horizontal"
                        className="brand-mark-svg is-horizontal"
                      />
                    </div>
                    <div className="brand-specimen-compact">
                      <span className="brand-specimen-tag">Compacta</span>
                      <BrandMark
                        id={proposal.id}
                        variant="compact"
                        className="brand-mark-svg is-compact"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section className="contact-band">
        <div>
          <span className="eyebrow text-primary">Ambiente experimental isolado</span>
          <h2>O logotipo atual do site permanece inalterado.</h2>
        </div>
        <Button variant="editorial" asChild>
          <Link to="/">
            <ArrowLeft /> Voltar ao início
          </Link>
        </Button>
      </section>
    </>
  );
}
