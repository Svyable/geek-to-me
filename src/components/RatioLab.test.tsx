import { describe, expect, it } from "vitest";
import { render, fireEvent, screen } from "@testing-library/react";
import RatioLab, { ratioPair } from "./RatioLab";

describe("proportional scaling", () => {
  it("preserves the ratio for every multiplier, but not equal positive additions", () => {
    for (let k=1; k<=5; k++) {
      const scaled=ratioPair(k,"scale"), added=ratioPair(k,"add");
      expect(scaled).toEqual({a:2*k,b:3*k});
      expect(3*scaled.a).toBe(2*scaled.b);
      expect(added).toEqual({a:k+1,b:k+2});
      expect(3*added.a-2*added.b).toBe(k-1);
    }
  });
  it("updates the visible ratio, textual diagram description and explanation when controls change", () => {
    render(<RatioLab />);
    expect(screen.getByText("Same ratio as 2:3.")).toBeInTheDocument();
    expect(screen.getByRole("img").querySelectorAll("rect")).toHaveLength(15);
    fireEvent.change(screen.getByRole("slider"), {target:{value:"3"}});
    expect(screen.getByText("2 × 3 : 3 × 3 = 6:9")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAccessibleName(/Changed: 6 cups juice, 9 cups water/);
    expect(screen.getByRole("img").querySelectorAll("rect")).toHaveLength(20);
    fireEvent.change(screen.getByRole("combobox"), {target:{value:"add"}});
    expect(screen.getByText("(2 + 2) : (3 + 2) = 4:5")).toBeInTheDocument();
    expect(screen.getByText("Different ratio from 2:3.")).toBeInTheDocument();
    expect(screen.getByRole("img").querySelectorAll("rect")).toHaveLength(14);
    fireEvent.change(screen.getByRole("slider"), {target:{value:"1"}});
    expect(screen.getByText("Same ratio as 2:3.")).toBeInTheDocument();
    expect(screen.getByRole("img").querySelectorAll("rect")).toHaveLength(10);
  });
});
