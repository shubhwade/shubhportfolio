import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Contact } from "@/components/sections/contact";
import { TooltipProvider } from "@/components/ui/tooltip";
import { EMAIL, GITHUB, LINKEDIN, RESUME } from "@/lib/utils";

const toast = vi.hoisted(() => ({ success: vi.fn() }));
vi.mock("sonner", () => ({ toast }));

const show = () => render(<TooltipProvider><Contact /></TooltipProvider>);

describe("contact", () => {
  it("copies the email address and confirms it", async () => {
    const user = userEvent.setup();
    show();
    await user.click(screen.getByRole("button", { name: EMAIL }));
    expect(await navigator.clipboard.readText()).toBe(EMAIL);
    expect(toast.success).toHaveBeenCalledWith("Email copied", { description: EMAIL });
  });

  it("does not claim the email was copied when the browser blocks it", async () => {
    const user = userEvent.setup();
    toast.success.mockClear();
    const write = vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("denied"));
    show();
    const button = screen.getByRole("button", { name: EMAIL });
    const icon = button.querySelector("svg")!.outerHTML;
    await user.click(button);
    await waitFor(() => expect(write).toHaveBeenCalledWith(EMAIL));
    expect(button.querySelector("svg")!.outerHTML).toBe(icon);
    expect(toast.success).not.toHaveBeenCalled();
  });

  it("links to every profile", () => {
    show();
    const href = (name: string) => screen.getByRole("link", { name }).getAttribute("href");
    expect(href("LinkedIn")).toBe(LINKEDIN);
    expect(href("GitHub")).toBe(GITHUB);
    expect(href("Résumé")).toBe(RESUME);
    expect(href("Email")).toBe(`mailto:${EMAIL}`);
  });

  it("keeps the copyright year current", () => {
    show();
    expect(screen.getByText(new RegExp(`© ${new Date().getFullYear()} Shubh Wade`))).toBeTruthy();
  });
});
