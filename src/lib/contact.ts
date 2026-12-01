import { z } from "zod";
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome com pelo menos 2 caracteres."),
  email: z.email("Informe um e-mail válido."),
  phone: z.string().refine((value) => {
    const digits = value.replaceAll(/\D/gu, "");
    return digits.length >= 10 && digits.length <= 13;
  }, "Informe um telefone válido com DDD."),
  type: z.enum(["interiores", "consultoria", "personalizacao", "planejamento"]),
  message: z
    .string()
    .trim()
    .min(10, "Conte um pouco mais sobre sua ideia (mínimo de 10 caracteres)."),
});
