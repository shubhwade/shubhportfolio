import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Experience } from "@/components/sections/experience";

describe("experience", () => {
  it("lists roles with the newest first", () => {
    render(<Experience />);
    const orgs = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(orgs.slice(0, 3)).toEqual(["Baroda BNP Paribas Mutual Fund", "Kimatsu India", "Springer Capital"]);
  });

  it("marks only one role as current", () => {
    render(<Experience />);
    expect(screen.getAllByText("Current")).toHaveLength(1);
  });

  it("links to the festival website", () => {
    render(<Experience />);
    expect(screen.getByRole("link", { name: "zephyr-tech.in" }).getAttribute("href")).toBe("https://www.zephyr-tech.in/");
  });
});
