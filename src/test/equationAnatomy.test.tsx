import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import katex from "katex";
import EquationAnatomy from "@/components/EquationAnatomy";
import { anatomyEquations, anatomyLatex } from "@/data/equationAnatomy";

describe("equation anatomy", () => {
  it("renders all authored expressions and definitions without KaTeX errors", () => {
    for (const eq of anatomyEquations) {
      expect(new Set(eq.parts.map(p => p.id)).size).toBe(eq.parts.length);
      const plain = anatomyLatex(eq);
      expect(plain).not.toContain("\\htmlClass");
      expect(() => katex.renderToString(plain, { throwOnError: true })).not.toThrow();
      const dom = document.createElement("div");
      dom.innerHTML = katex.renderToString(anatomyLatex(eq, true), {
        throwOnError: true, strict: "ignore", trust: c => c.command === "\\htmlClass",
      });
      for (const part of eq.parts) {
        expect(dom.querySelector(".katex-html .anatomy-" + part.id)).not.toBeNull();
        expect(() => katex.renderToString(part.latex, { throwOnError: true })).not.toThrow();
        if (part.definition) expect(() => katex.renderToString(part.definition!, { throwOnError: true })).not.toThrow();
      }
    }
  });
  it("explodes, inspects, switches specimen and reassembles", () => {
    render(<MemoryRouter><EquationAnatomy /></MemoryRouter>);
    const toggle = screen.getByRole("button", { name: "Explode equation" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("button", { name: "Inspect Maximum modulus" })).toBeNull();
    fireEvent.click(toggle);
    const part = screen.getByRole("button", { name: "Inspect Maximum modulus" });
    fireEvent.click(part);
    expect(part).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/At radius r, maximize/)).toBeInTheDocument();
    fireEvent.change(screen.getByRole("combobox", { name: "Specimen" }), { target: { value: "1" } });
    expect(screen.getByRole("heading", { name: "The dominating number" })).toBeInTheDocument();
    expect(screen.queryByText(/At radius r, maximize/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Reassemble" }));
    expect(screen.getByRole("button", { name: "Explode equation" })).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("button", { name: "Inspect Eventual domination" })).toBeNull();
  });
});
