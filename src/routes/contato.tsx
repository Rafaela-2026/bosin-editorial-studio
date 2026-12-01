import { createFileRoute } from "@tanstack/react-router";
import { ContactForm } from "@/components/site/contact-form";
import { pageMeta } from "@/lib/studio";
export const Route = createFileRoute("/contato")({
  head: () =>
    pageMeta(
      "Vamos conversar",
      "Conte sua ideia à BÔSIN, estúdio de design de interiores em São Carlos — SP. O primeiro passo para um espaço com a sua identidade.",
    ),
  component: Contact,
});
function Contact() {
  return (
    <>
      <section className="page-intro fade-in">
        <span className="eyebrow text-primary">Vamos conversar</span>
        <h1 className="page-title">
          Toda transformação
          <br />
          começa com uma boa conversa.
        </h1>
        <p className="body-copy">Queremos conhecer seu espaço e o que você imagina para ele.</p>
      </section>
      <section className="contact-layout">
        <aside className="contact-aside">
          <h2>BÔSIN</h2>
          <p>
            Interiores com bossa.
            <br />
            São Carlos — SP, Brasil
          </p>
          <div className="social-pending">
            <h2>Em breve, mais perto.</h2>
            <p>
              Os canais de WhatsApp e Instagram serão disponibilizados aqui assim que os contatos
              oficiais do estúdio forem definidos.
            </p>
          </div>
        </aside>
        <ContactForm />
      </section>
    </>
  );
}
