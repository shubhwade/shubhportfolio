import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Hero } from "@/components/sections/hero";
import { RESUME } from "@/lib/utils";

describe("hero", () => {
  it("reads as one headline to a screen reader", () => {
    render(<Hero />);
    const h1 = screen.getByRole("heading", { level: 1 });
    const spoken = [...h1.querySelectorAll("[aria-label]")].map((e) => e.getAttribute("aria-label")).join(" ");
    expect(spoken).toBe("I turn financial statements into decisions.");
  });

  it("describes the portrait and reserves its space", () => {
    render(<Hero />);
    const img = screen.getByRole("img", { name: "Shubh Wade" });
    expect(img.getAttribute("width")).toBe("908");
    expect(img.getAttribute("height")).toBe("1280");
  });

  it("offers the work and the résumé", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "View my work" }).getAttribute("href")).toBe("#work");
    expect(screen.getByRole("link", { name: "Résumé" }).getAttribute("href")).toBe(RESUME);
  });
});
