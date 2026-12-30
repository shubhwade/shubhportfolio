import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Credentials } from "@/components/sections/credentials";

describe("credentials", () => {
  it("links certificates to the issuer's own verification page", () => {
    render(<Credentials />);
    const hosts = screen.getAllByRole<HTMLAnchorElement>("link").map((l) => new URL(l.href).hostname);
    expect(hosts).toEqual(["www.coursera.org", "www.udemy.com"]);
  });

  it("offers Verify only where there is something to verify", () => {
    render(<Credentials />);
    for (const el of screen.getAllByText("Verify credential")) expect(el.closest("a")).not.toBeNull();
    const degree = screen.getByRole("heading", { name: "B.E. Information Technology" });
    expect(degree.closest("a")).toBeNull();
    expect(screen.getAllByText("Verify credential")).toHaveLength(2);
  });
});
