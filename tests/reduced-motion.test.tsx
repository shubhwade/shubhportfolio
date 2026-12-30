import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { CursorRing, NumberTicker } from "@/components/motion";
import { setMedia } from "./setup";

/* Kept in its own file because Motion reads this preference once and remembers it */
describe("visitors who prefer reduced motion", () => {
  beforeEach(() => setMedia("prefers-reduced-motion", "pointer: fine"));

  it("see final figures straight away", () => {
    render(<NumberTicker value={17.5} decimals={1} suffix="k+" />);
    expect(screen.getByText("17.5k+")).toBeTruthy();
  });

  it("do not get the trailing cursor ring", () => {
    const { container } = render(<CursorRing />);
    expect(container.firstChild).toBeNull();
  });
});
