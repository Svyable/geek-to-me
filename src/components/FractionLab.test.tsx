import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import FractionLab from "./FractionLab";

describe("fraction subdivision teaching controls", () => {
  it("subdivides both selected and unselected pieces, preserving the endpoint in every control state", () => {
    render(<FractionLab />);
    const choice = screen.getByRole("combobox", { name: /Starting fraction/ });
    const slider = screen.getByRole("slider", { name: /Subdivide each piece/ });
    const choices = [[1,2],[1,3],[2,3],[3,4],[0,3],[3,3]];
    for (const [index, [n,d]] of choices.entries()) {
      fireEvent.change(choice, { target: { value: String(index) } });
      for (let k = 1; k <= 5; k++) {
        fireEvent.change(slider, { target: { value: String(k) } });
        expect(screen.getByTestId("selected-count")).toHaveTextContent(`Selected pieces: ${n} × ${k} = ${n*k}`);
        expect(screen.getByTestId("unselected-count")).toHaveTextContent(`Unselected pieces: ${d-n} × ${k} = ${(d-n)*k}`);
        const before = Number(screen.getByTestId("Before-endpoint").getAttribute("x1"));
        const after = Number(screen.getByTestId("After-endpoint").getAttribute("x1"));
        expect(before).toBeCloseTo(16+288*n/d, 10);
        expect(after).toBeCloseTo(before, 10);
        expect(screen.queryAllByText("No selected length")).toHaveLength(n === 0 ? 2 : 0);
      }
    }
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(choice).toHaveValue("2");
    expect(slider).toHaveValue("2");
    expect(screen.getByTestId("selected-count")).toHaveTextContent("2 × 2 = 4");
    expect(screen.getByTestId("unselected-count")).toHaveTextContent("1 × 2 = 2");
  });
});
