import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Skills } from "@/components/sections/skills";

describe("skills", () => {
  it("shows four groups, each with at least four different skills", () => {
    render(<Skills />);
    const lists = screen.getAllByRole("list");
    expect(lists).toHaveLength(4);
    for (const list of lists) {
      const items = within(list).getAllByRole("listitem").map((i) => i.textContent);
      expect(items.length).toBeGreaterThanOrEqual(4);
      expect(new Set(items).size).toBe(items.length);
    }
  });

  it("leads with financial analysis", () => {
    render(<Skills />);
    expect(screen.getAllByRole("heading", { level: 3 })[0].textContent).toBe("Financial analysis");
  });
});
