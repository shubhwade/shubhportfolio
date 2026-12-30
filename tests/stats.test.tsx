import { act, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NumberTicker } from "@/components/motion";
import { Stats } from "@/components/sections/stats";
import { scrollIntoView } from "./setup";

describe("highlight numbers", () => {
  it("counts up from zero once scrolled into view", async () => {
    const { container } = render(<NumberTicker value={25} suffix="+" />);
    const el = container.firstElementChild!;
    expect(el.textContent).toBe("0+");
    act(() => scrollIntoView(el));
    await waitFor(() => expect(el.textContent).toBe("25+"), { timeout: 4000 });
  });

  it("labels all four figures", () => {
    render(<Stats />);
    for (const label of [/downloads on PyPI/, /Finance internships/, /releases shipped/, /CGPA out of 10/]) {
      expect(screen.getByText(label)).toBeTruthy();
    }
  });

  it("hides the marquee's second copy from screen readers", () => {
    render(<Stats />);
    const copies = screen.getAllByText("Fixed income");
    expect(copies).toHaveLength(2);
    expect(copies.filter((c) => c.closest("[aria-hidden]"))).toHaveLength(1);
  });
});
