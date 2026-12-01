import { useState } from "react";
import type { SubmitEvent, ReactElement } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactSchema } from "@/lib/contact";

export function ContactForm(): ReactElement {
  const [result, setResult] = useState("");
  function handleSubmit(event: SubmitEvent<HTMLFormElement>): void {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = contactSchema.safeParse({
      name: form.get("name"),
      email: form.get("email"),
      phone: form.get("phone"),
      type: form.get("type"),
      message: form.get("message"),
    });
    if (!parsed.success) {
      setResult(parsed.error.issues[0]?.message ?? "Confira os campos preenchidos.");
      return;
    }
    setResult(
      "Os dados estão preenchidos corretamente. Nenhuma mensagem foi enviada: o envio será disponibilizado quando os canais de contato do estúdio forem conectados.",
    );
  }
  return (
    <form
      className="contact-form"
      onSubmit={handleSubmit}
      onChange={() => {
        setResult("");
      }}
    >
      <div className="field">
        <label htmlFor="name">Seu nome *</label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          placeholder="Como podemos chamar você?"
          required
          minLength={2}
        />
      </div>
      <div className="field">
        <label htmlFor="email">E-mail *</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="voce@exemplo.com"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="phone">Telefone com DDD *</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="(16) 99999-9999"
          required
        />
      </div>
      <div className="field">
        <label htmlFor="type">Tipo de projeto *</label>
        <select id="type" name="type" defaultValue="" required>
          <option value="" disabled>
            Selecione uma opção
          </option>
          <option value="interiores">Design de interiores</option>
          <option value="consultoria">Consultoria de interiores</option>
          <option value="personalizacao">Imóvel na planta</option>
          <option value="planejamento">Planejamento residencial</option>
        </select>
      </div>
      <div className="field field-full">
        <label htmlFor="message">Conte um pouco sobre sua ideia *</label>
        <textarea
          id="message"
          name="message"
          placeholder="Seu espaço, seus desejos, seu jeito de viver…"
          required
          minLength={10}
          rows={4}
        />
      </div>
      <p className="form-notice field-full">
        * Campos obrigatórios. Nesta primeira versão, o formulário apenas valida os dados. As
        informações não são enviadas nem armazenadas.
      </p>
      <div className="field-full">
        <Button type="submit" variant="studio">
          Validar informações <ArrowUpRight />
        </Button>
      </div>
      {result !== "" && (
        <p className="form-result field-full" role="status">
          {result}
        </p>
      )}
    </form>
  );
}
