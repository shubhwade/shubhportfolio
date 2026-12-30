import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Nav } from "@/components/sections/nav";
import { RESUME } from "@/lib/utils";
import { scrollIntoView } from "./setup";

const LABELS = ["Work", "Experience", "Skills", "Credentials", "Contact"];

describe("navigation", () => {
  it("links to each section", () => {
    render(<Nav />);
    const links = within(screen.getByRole("navigation", { name: "Sections" })).getAllByRole("link");
    expect(links.map((l) => l.textContent)).toEqual(LABELS);
    expect(links.map((l) => l.getAttribute("href"))).toEqual(LABELS.map((l) => `#${l.toLowerCase()}`));
  });

  it("highlights the section that is on screen", () => {
    render(<><Nav /><section id="work" /><section id="skills" /></>);
    const skills = within(screen.getByRole("navigation", { name: "Sections" })).getByRole("link", { name: "Skills" });
    expect(skills.className).not.toMatch(/(^| )text-bg( |$)/);
    act(() => scrollIntoView(document.getElementById("skills")!));
    expect(skills.className).toMatch(/(^| )text-bg( |$)/);
  });

  it("opens the mobile menu and closes it after a choice", async () => {
    const user = userEvent.setup();
    render(<Nav />);
    expect(screen.queryByRole("dialog")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    const menu = screen.getByRole("dialog", { name: "Menu" });
    expect(within(menu).getByRole("link", { name: "Download résumé" }).getAttribute("href")).toBe(RESUME);
    await user.click(within(menu).getByRole("link", { name: /Experience/ }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("closes the mobile menu with the close button", async () => {
    const user = userEvent.setup();
    render(<Nav />);
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    await user.click(screen.getByRole("button", { name: "Close menu" }));
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
