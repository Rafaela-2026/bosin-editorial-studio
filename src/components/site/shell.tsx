import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";

const navigation: ReadonlyArray<{
  to: "/" | "/sobre" | "/projetos" | "/servicos" | "/contato";
  label: string;
}> = [
  { to: "/", label: "Início" },
  { to: "/sobre", label: "Sobre" },
  { to: "/projetos", label: "Projetos" },
  { to: "/servicos", label: "Serviços" },
  { to: "/contato", label: "Contato" },
];
export function Header(): ReactElement {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a href="#conteudo" className="skip-link">
        Ir para o conteúdo
      </a>
      <header className="site-header">
        <Link to="/" className="wordmark" aria-label="BÔSIN — início">
          BÔSIN
        </Link>
        <Button
          variant="ghost"
          size="icon"
          className="mobile-toggle"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => {
            setOpen(!open);
          }}
        >
          {open ? <X /> : <Menu />}
        </Button>
        <nav
          id="menu-principal"
          className={`nav${open ? " is-open" : ""}`}
          aria-label="Navegação principal"
        >
          {navigation.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: true }}
              className="nav-link"
              onClick={() => {
                setOpen(false);
              }}
            >
              {label}
            </Link>
          ))}
          <Button asChild variant="studio" className="nav-contact">
            <Link
              to="/contato"
              onClick={() => {
                setOpen(false);
              }}
            >
              Vamos conversar <ArrowUpRight />
            </Link>
          </Button>
        </nav>
      </header>
    </>
  );
}
export function Footer(): ReactElement {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link to="/" className="wordmark" aria-label="BÔSIN — início">
            BÔSIN
          </Link>
          <p>Interiores com bossa.</p>
        </div>
        <nav className="footer-links" aria-label="Navegação do rodapé">
          {navigation.map(({ to, label }) => (
            <Link key={to} to={to}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="footer-bottom">
        <p>São Carlos — SP, Brasil</p>
        <p>© {new Date().getFullYear()} BÔSIN. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
export function ContactBand(): ReactElement {
  return (
    <section className="contact-band">
      <div>
        <span className="eyebrow text-primary">O próximo espaço começa com uma conversa</span>
        <h2>Vamos dar bossa ao seu morar?</h2>
      </div>
      <Button variant="editorial" asChild>
        <Link to="/contato">
          Conte sua ideia <ArrowUpRight />
        </Link>
      </Button>
    </section>
  );
}
