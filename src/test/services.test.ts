import { describe, expect, it } from "vitest";
import { heroCategories, serviceMessage, services, whatsappLink } from "@/content/site";

describe("services", () => {
  it("lists exactly the services the client asked for, in order", () => {
    expect(services.map((s) => s.name)).toEqual([
      "1ª Habilitação A",
      "1ª Habilitação B",
      "1ª Habilitação AB",
      "Adição de categoria A",
      "Adição de categoria B",
      "Renovação A, B, C, D e E",
      "Troca da CNH Provisória",
      "2ª via da CNH",
      "Reabilitação",
      "Alteração de dados",
      "Curso Teórico Online (EAD)",
      "Treinamento para Habilitados",
      "Cursos especializados C, D e E",
      "Curso de reciclagem",
      "Curso de atualização",
    ]);
  });

  it("pre-fills the WhatsApp message with the service name", () => {
    const troca = services.find((s) => s.id === "troca-provisoria")!;
    const url = new URL(whatsappLink(serviceMessage(troca)));
    expect(url.pathname).toBe("/5566996922805");
    expect(url.searchParams.get("text")).toBe("Olá! Tenho interesse em: Troca da CNH Provisória");
  });

  it("points every hero sign to an existing service card", () => {
    const ids = services.map((s) => s.id);
    for (const c of heroCategories) expect(ids).toContain(c.serviceId);
  });
});
