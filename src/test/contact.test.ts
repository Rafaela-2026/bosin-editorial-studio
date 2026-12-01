import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/contact";

const valid = {
  name: "Pessoa Teste",
  email: "pessoa@example.com",
  phone: "(16) 99999-1234",
  type: "interiores",
  message: "Gostaria de planejar minha sala.",
};

describe("Contact validation", () => {
  it("accepts valid contact information", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });
  it("rejects an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, email: "invalido" }).success).toBe(false);
  });
  it("requires a telephone with area code", () => {
    expect(contactSchema.safeParse({ ...valid, phone: "123" }).success).toBe(false);
  });
  it("requires a project type", () => {
    expect(contactSchema.safeParse({ ...valid, type: "" }).success).toBe(false);
  });
  it("requires a name and meaningful message", () => {
    expect(contactSchema.safeParse({ ...valid, name: "", message: "" }).success).toBe(false);
  });
});
