import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { setMedia } from "./setup";

const lenis = vi.hoisted(() => ({ created: 0, destroyed: 0 }));
vi.mock("lenis", () => ({
  default: class {
    constructor() { lenis.created++; }
    raf() {}
    destroy() { lenis.destroyed++; }
  },
}));

import App from "@/App";

describe("the whole page", () => {
  beforeEach(() => { lenis.created = 0; lenis.destroyed = 0; });

  it("shows the sections in reading order", () => {
    const { container } = render(<App />);
    const ids = [...container.querySelectorAll("main > section[id]")].map((s) => s.id);
    expect(ids).toEqual(["top", "work", "experience", "skills", "credentials", "contact"]);
  });

  it("has a target for every in-page link", () => {
    const { container } = render(<App />);
    const anchors = [...container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
    expect(anchors.length).toBeGreaterThan(0);
    for (const a of anchors) {
      const id = a.getAttribute("href")!.slice(1);
      expect(document.getElementById(id), `#${id}`).not.toBeNull();
    }
  });

  it("has exactly one h1", () => {
    render(<App />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
  });

  it("opens external links safely in a new tab", () => {
    const { container } = render(<App />);
    const external = [...container.querySelectorAll<HTMLAnchorElement>('a[href^="http"]')];
    expect(external.length).toBeGreaterThan(5);
    for (const a of external) {
      expect(a.href).toMatch(/^https:\/\//);
      expect(a.target, a.href).toBe("_blank");
      expect(a.rel, a.href).toContain("noopener");
    }
  });

  it("starts smooth scrolling and stops it on unmount", () => {
    const { unmount } = render(<App />);
    expect(lenis.created).toBe(1);
    unmount();
    expect(lenis.destroyed).toBe(1);
  });

  it("leaves native scrolling alone for visitors who prefer reduced motion", () => {
    setMedia("prefers-reduced-motion");
    render(<App />);
    expect(lenis.created).toBe(0);
  });
});
