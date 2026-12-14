import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import DiffusionBridge from "./DiffusionBridge";
import { exactTwoStepCounts, minimumReturnErrorNumerator, twoStepCounts } from "./ProbabilityLesson";

describe("exact two-step walk probability versus simulation", () => {
  it("enumerates all four equally likely pairs independently", () => {
    const counts = [0,0,0];
    for (const a of [-1,1]) for (const b of [-1,1]) counts[(a+b+2)/2]++;
    expect(exactTwoStepCounts).toEqual(counts);
    expect(counts[1]/4).toBe(1/2);
  });

  it("replays the default worked example and preserves the sequence prefix", () => {
    expect(twoStepCounts(1,1)).toEqual([1,0,0]);
    expect(twoStepCounts(1,10)).toEqual([3,6,1]);
    for (const seed of [0,1,2,42,4294967295]) {
      let previous = twoStepCounts(seed,0);
      for (let n=1;n<=1000;n++) {
        const counts = twoStepCounts(seed,n);
        expect(counts.reduce((s,c)=>s+c,0)).toBe(n);
        expect(counts.every((c,i)=>Number.isInteger(c)&&c>=previous[i]&&c<=previous[i]+1)).toBe(true);
        previous=counts;
      }
      expect(twoStepCounts(seed,1000)).toEqual(previous);
    }
    expect(twoStepCounts(2,10)).not.toEqual(twoStepCounts(1,10));
  });

  it("computes the sharp attainable error for every allowed trial count", () => {
    for (let n=1;n<=1000;n++) {
      let best = Infinity;
      for (let r=0;r<=n;r++) best = Math.min(best, Math.abs(2*r-n));
      expect(minimumReturnErrorNumerator(n)).toBe(best);
    }
  });

  it("makes nonmonotone convergence observable one walk at a time", () => {
    expect(twoStepCounts(1,2)).toEqual([1,1,0]);
    expect(twoStepCounts(1,3)).toEqual([1,2,0]);
    render(<MemoryRouter><DiffusionBridge/></MemoryRouter>);
    const lesson = within(screen.getByRole("region",{name:"Exact probability and simulated frequency"}));
    const slider = lesson.getByRole("slider",{name:/Number of simulated walks/});
    const add = lesson.getByRole("button",{name:"Add one walk"});
    fireEvent.click(lesson.getByRole("button",{name:"New sequence"}));
    fireEvent.click(lesson.getByRole("button",{name:"Try prediction: first two walks"}));
    expect(slider).toHaveValue("2");
    expect(lesson.getByText(/Sequence 1:/)).toBeInTheDocument();
    expect(lesson.getByText("Return to zero: exactly 1/2; observed 1/2 (≈ 50.0%).")).toBeInTheDocument();
    expect(lesson.getByText(/Distance from the exact return probability:/)).toHaveTextContent("0/4 (≈ 0.0 percentage points)");
    expect(lesson.getByText(/Best possible distance with 2 walks:/)).toHaveTextContent("0/4 (≈ 0.0 percentage points). An exact 50% frequency is possible, but not guaranteed.");
    fireEvent.click(add);
    expect(slider).toHaveValue("3");
    expect(lesson.getByText("Return to zero: exactly 1/2; observed 2/3 (≈ 66.7%).")).toBeInTheDocument();
    expect(lesson.getByText(/Distance from the exact return probability:/)).toHaveTextContent("1/6 (≈ 16.7 percentage points)");
    expect(lesson.getByText(/Best possible distance with 3 walks:/)).toHaveTextContent("1/6 (≈ 16.7 percentage points). An exact 50% frequency is impossible with an odd number of walks.");
    fireEvent.click(lesson.getByRole("button",{name:"1000 walks"}));
    expect(add).toBeDisabled();
    fireEvent.click(lesson.getByRole("button",{name:"Reset"}));
    expect(add).toBeEnabled();
    expect(slider).toHaveValue("10");
  });

  it("extends the existing diffusion experiment with accessible frequency controls", () => {
    render(<MemoryRouter><DiffusionBridge/></MemoryRouter>);
    const lesson = within(screen.getByRole("region",{name:"Exact probability and simulated frequency"}));
    const slider=lesson.getByRole("slider",{name:/Number of simulated walks/});
    expect(lesson.getByText("Return to zero: exactly 1/2; observed 6/10 (≈ 60.0%).")).toBeInTheDocument();
    expect(lesson.getByText(/Best possible distance with 10 walks:/)).toHaveTextContent("0/20 (≈ 0.0 percentage points)");
    expect(lesson.getAllByTestId("exact-bar").map(x=>x.getAttribute("height"))).toEqual(["36","72","36"]);
    fireEvent.change(slider,{target:{value:"1"}});
    expect(lesson.getAllByTestId("observed-bar").map(x=>x.getAttribute("height"))).toEqual(["144","0","0"]);
    expect(lesson.getByRole("img")).toHaveAccessibleName(/counts at minus two, zero and plus two are 1, 0, 0/);
    fireEvent.click(lesson.getByRole("button",{name:"1000 walks"}));
    expect(slider).toHaveValue("1000");
    fireEvent.click(lesson.getByRole("button",{name:"10 walks"}));
    expect(lesson.getByText("Return to zero: exactly 1/2; observed 6/10 (≈ 60.0%).")).toBeInTheDocument();
    fireEvent.click(lesson.getByRole("button",{name:"New sequence"}));
    expect(lesson.getByText(/Sequence 2:/)).toBeInTheDocument();
    fireEvent.click(lesson.getByRole("button",{name:"Reset"}));
    expect(slider).toHaveValue("10");
    expect(lesson.getByText("Return to zero: exactly 1/2; observed 6/10 (≈ 60.0%).")).toBeInTheDocument();
    expect(screen.getByRole("slider",{name:/Walk steps/})).toHaveValue("16");
  });
});
