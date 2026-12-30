import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Work } from "@/components/sections/work";

describe("selected work", () => {
  it("numbers the projects to match how many there are", () => {
    render(<Work />);
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(5);
    cards.forEach((c, i) => expect(within(c).getByText(`0${i + 1} / 0${cards.length}`)).toBeTruthy());
  });

  it("gives every project its own link to try it", () => {
    render(<Work />);
    const first = screen.getAllByRole("article").map((c) => within(c).getAllByRole("link")[0].getAttribute("href"));
    expect(new Set(first).size).toBe(first.length);
  });

  it("points Isoline at its site, PyPI and GitHub", () => {
    render(<Work />);
    const card = screen.getByRole("heading", { name: "Isoline" }).closest("article")!;
    const hrefs = within(card).getAllByRole("link").map((l) => l.getAttribute("href"));
    expect(hrefs).toEqual(["https://isolinee.vercel.app", "https://pypi.org/project/isoline/", "https://github.com/shubhwade/isoline"]);
  });

  it("says the Isoline scores are sample output", () => {
    render(<Work />);
    expect(screen.getByRole("img", { name: /sample company/ }).textContent).toContain("SYNTHETIC COMPANY");
  });
});
