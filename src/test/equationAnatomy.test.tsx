import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import katex from "katex";
import EquationAnatomy from "@/components/EquationAnatomy";
import { anatomyEquations, anatomyLatex, anatomyIdForTicker } from "@/data/equationAnatomy";

describe("equation anatomy", () => {
  it("covers all twelve homepage equations and keeps every anchor unique", () => {
    expect(anatomyEquations.filter(e=>e.tickerName)).toHaveLength(12);
    expect(new Set(anatomyEquations.map(e=>e.id)).size).toBe(anatomyEquations.length);
    expect(anatomyIdForTicker("Mass-Energy Equivalence")).toBe("mass-energy");
    expect(anatomyIdForTicker("Euler's Identity")).toBe("euler");
    expect(anatomyIdForTicker("Euler-Lagrange Equation")).toBe("euler-lagrange");
  });
  it("opens a deep-linked specimen and supports zoom and connector visibility", () => {
    render(<MemoryRouter><EquationAnatomy initialId="mass-energy" initiallyExpanded /></MemoryRouter>);
    expect(screen.getByRole("heading", {name:"Mass-Energy Equivalence"})).toBeInTheDocument();
    fireEvent.change(screen.getByRole("slider", {name:"Math zoom"}), {target:{value:"130"}});
    expect(screen.getByText("130%")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", {name:"Connectors on"}));
    expect(screen.getByRole("button", {name:"Connectors off"})).toHaveAttribute("aria-pressed","false");
    fireEvent.click(screen.getByRole("button", {name:"Inspect Rest energy"}));
    expect(screen.getByText("In this equation E denotes rest energy.")).toBeInTheDocument();
  });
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
  it("traverses linked definitions from the featured theorem", () => {
    render(<MemoryRouter><EquationAnatomy featured /></MemoryRouter>);
    expect(screen.getByRole("heading", { name: "Universal growth comparison theorem" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Lean", exact: true }));
    expect(screen.getByText(/exact_cardinal_threshold/, { selector: "code" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Explode equation" }));
    fireEvent.click(screen.getByRole("button", { name: "Inspect Universal comparison cardinal" }));
    fireEvent.click(screen.getByRole("button", { name: "Explode definition" }));
    expect(screen.getByRole("heading", { name: "The universal comparison cardinal" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Back to Universal growth comparison theorem/ }));
    fireEvent.click(screen.getByRole("button", { name: "Inspect Dominating number" }));
    fireEvent.click(screen.getByRole("button", { name: "Explode definition" }));
    expect(screen.getByRole("heading", { name: "The dominating number" })).toBeInTheDocument();
  });
  it("resolves all definition references", () => {
    for (const equation of anatomyEquations) for (const part of equation.parts) {
      if (part.ref) expect(anatomyEquations.some(e => e.id === part.ref)).toBe(true);
    }
  });
  it("explodes, inspects, switches specimen and reassembles", () => {
    render(<MemoryRouter><EquationAnatomy initialId="comparison-514" /></MemoryRouter>);
    const toggle = screen.getByRole("button", { name: "Explode equation" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("button", { name: "Inspect Maximum modulus" })).toBeNull();
    fireEvent.click(toggle);
    const part = screen.getByRole("button", { name: "Inspect Maximum modulus" });
    fireEvent.click(part);
    expect(part).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/At radius r, maximize/)).toBeInTheDocument();
    fireEvent.change(screen.getByRole("combobox", { name: "Specimen" }), { target: { value: String(anatomyEquations.findIndex(e => e.id === "dominating-number")) } });
    expect(screen.getByRole("heading", { name: "The dominating number" })).toBeInTheDocument();
    expect(screen.queryByText(/At radius r, maximize/)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Reassemble" }));
    expect(screen.getByRole("button", { name: "Explode equation" })).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("button", { name: "Inspect Eventual domination" })).toBeNull();
  });
});
