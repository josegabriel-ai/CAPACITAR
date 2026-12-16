import { describe, expect, it } from "vitest";
import { whatsappLink } from "@/content/site";

describe("whatsappLink", () => {
  it("opens a chat with the Capacitar number (66) 99692-2805", () => {
    expect(whatsappLink("Olá")).toBe("https://wa.me/5566996922805?text=Ol%C3%A1");
  });
});
