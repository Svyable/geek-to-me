import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import VectorAdditionLab, { vectorAdditionModel } from "./VectorAdditionLab";

describe("vector addition", () => {
  it("preserves both translated displacements and their common endpoint", () => {
    for (let ax = -3; ax <= 3; ax++) for (let ay = -3; ay <= 3; ay++)
      for (let bx = -3; bx <= 3; bx++) for (let by = -3; by <= 3; by++) {
        const a = [ax, ay] as const, b = [bx, by] as const;
        const { sum, sumCorner, translatedA, translatedB } = vectorAdditionModel(a, b);
        expect(sumCorner).toEqual([ax + bx, 0]);
        expect(sum).toEqual([ax + bx, ay + by]);
        expect(vectorAdditionModel(b, a).sum).toEqual(sum);
        expect(translatedA.to.map((v, i) => v - translatedA.from[i])).toEqual(a);
        expect(translatedB.to.map((v, i) => v - translatedB.from[i])).toEqual(b);
        expect(sum.every(v => Math.abs(v) <= 6)).toBe(true);
      }
  });

  it("switches construction without changing the result and handles cancellation, zero and reset", () => {
    render(<VectorAdditionLab/>);
    const img = screen.getByRole("img");
    const bArrow = () => within(img).getByTestId("arrow-b").querySelector("line");
    expect(img).toHaveAccessibleName(/B goes from \(3, 1\) to \(2, 3\)/);
    expect(bArrow()).toHaveAttribute("x1", "223");
    expect(bArrow()).toHaveAttribute("y2", "97");
    fireEvent.click(screen.getByRole("radio", { name: "Parallelogram" }));
    expect(img).toHaveAccessibleName(/B goes from \(0, 0\) to \(-1, 2\)/);
    expect(bArrow()).toHaveAttribute("x1", "160");
    expect(bArrow()).toHaveAttribute("y2", "118");
    expect(within(img).getByTestId("translated-sides")).toBeInTheDocument();
    expect(screen.getByText("A + B = (3, 1) + (-1, 2) = (2, 3)")).toBeInTheDocument();
    fireEvent.change(screen.getByRole("slider", { name: /B horizontal/ }), { target: { value: "-3" } });
    fireEvent.change(screen.getByRole("slider", { name: /B vertical/ }), { target: { value: "-1" } });
    expect(screen.getByText("The displacements cancel exactly.")).toBeInTheDocument();
    expect(within(img).getByTestId("arrow-sum").tagName.toLowerCase()).toBe("circle");
    fireEvent.change(screen.getByRole("slider", { name: /B horizontal/ }), { target: { value: "0" } });
    fireEvent.change(screen.getByRole("slider", { name: /B vertical/ }), { target: { value: "0" } });
    expect(within(img).getByTestId("arrow-b").tagName.toLowerCase()).toBe("circle");
    expect(screen.getByText("A + B = (3, 1) + (0, 0) = (3, 1)")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByRole("radio", { name: "Head-to-tail" })).toBeChecked();
    expect(screen.getByRole("slider", { name: /B horizontal/ })).toHaveValue("-1");
    expect(screen.getByText("A + B = (3, 1) + (-1, 2) = (2, 3)")).toBeInTheDocument();
  });

  it("projects the resultant onto signed horizontal and vertical legs, including cancellation and reset", () => {
    render(<VectorAdditionLab/>);
    const toggle = screen.getByRole("checkbox", { name: "Show resultant component path" });
    const path = () => screen.getByTestId("sum-component-path");
    expect(toggle).not.toBeChecked();
    expect(screen.queryByTestId("sum-component-path")).not.toBeInTheDocument();
    fireEvent.click(toggle);
    expect(path()).toHaveAttribute("d", "M160 160 H202 V97");
    expect(screen.getByTestId("sum-component-description")).toHaveTextContent("(0, 0) → (2, 0) → (2, 3)");
    fireEvent.click(screen.getByRole("radio", { name: "Parallelogram" }));
    expect(path()).toHaveAttribute("d", "M160 160 H202 V97");
    fireEvent.change(screen.getByRole("slider", { name: /B horizontal/ }), { target: { value: "-3" } });
    expect(path()).toHaveAttribute("d", "M160 160 H160 V97");
    expect(screen.getByTestId("sum-component-description")).toHaveTextContent("horizontal leg has signed change 0");
    fireEvent.change(screen.getByRole("slider", { name: /A horizontal/ }), { target: { value: "-3" } });
    fireEvent.change(screen.getByRole("slider", { name: /B vertical/ }), { target: { value: "-3" } });
    expect(path()).toHaveAttribute("d", "M160 160 H34 V202");
    expect(screen.getByTestId("sum-component-description")).toHaveTextContent("vertical leg has signed change -2");
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(toggle).not.toBeChecked();
    expect(screen.queryByTestId("sum-component-path")).not.toBeInTheDocument();
  });

  it("swaps the first stop without moving the sum, in both constructions", () => {
    render(<VectorAdditionLab/>);
    const img = screen.getByRole("img");
    const swap = screen.getByRole("button", { name: "Swap A and B" });
    const arrow = (kind: string) => within(img).getByTestId("arrow-" + kind).querySelector("line");
    const sumLine = arrow("sum")?.outerHTML;
    fireEvent.click(swap);
    expect(img).toHaveAccessibleName(/A goes from \(0, 0\) to \(-1, 2\)/);
    expect(img).toHaveAccessibleName(/B goes from \(-1, 2\) to \(2, 3\)/);
    expect(arrow("b")).toHaveAttribute("x1", "139");
    expect(arrow("b")).toHaveAttribute("y1", "118");
    expect(arrow("sum")?.outerHTML).toBe(sumLine);
    expect(screen.getByRole("slider", { name: /A horizontal/ })).toHaveValue("-1");
    expect(screen.getByRole("slider", { name: /B vertical/ })).toHaveValue("1");
    expect(screen.getByText("A + B = (-1, 2) + (3, 1) = (2, 3)")).toBeInTheDocument();
    fireEvent.click(swap);
    expect(img).toHaveAccessibleName(/B goes from \(3, 1\) to \(2, 3\)/);
    expect(arrow("sum")?.outerHTML).toBe(sumLine);
    fireEvent.click(screen.getByRole("radio", { name: "Parallelogram" }));
    fireEvent.click(swap);
    expect(screen.getByRole("radio", { name: "Parallelogram" })).toBeChecked();
    expect(img).toHaveAccessibleName(/B goes from \(0, 0\) to \(3, 1\)/);
    expect(arrow("sum")?.outerHTML).toBe(sumLine);
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByRole("radio", { name: "Head-to-tail" })).toBeChecked();
    expect(screen.getByText("A + B = (3, 1) + (-1, 2) = (2, 3)")).toBeInTheDocument();
  });
});
