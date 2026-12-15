import { describe, expect, it } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import GrowthWitnessLab from "./GrowthWitnessLab";
import { growthAt, growthIncrement, growthRelativeRates } from "./GrowthLesson";

describe("linear versus exponential growth", () => {
  it("matches independent exact repeated addition and multiplication for every control state", () => {
    for(let k=0;k<=10;k++){
      let add=1n, multiply=1n, denominator=1n;
      for(let n=0;n<=10;n++){
        const p=growthAt(k,n);
        expect([p.linear,p.exponential,p.denominator].every(Number.isSafeInteger)).toBe(true);
        expect(BigInt(p.linear)).toBe(add);
        expect(BigInt(p.exponential)).toBe(multiply);
        expect(BigInt(p.denominator)).toBe(denominator);
        expect(p.exponential>=p.linear).toBe(true);
        expect(p.exponential===p.linear).toBe(k===0||n<=1);
        const increment=growthIncrement(k,n);
        const relative=growthRelativeRates(k,n);
        if(n===0) {
          expect(increment).toBeNull();
          expect(relative).toBeNull();
        }
        else {
          expect(increment?.denominator).toBe(p.denominator);
          expect(BigInt(increment!.linear)).toBe(BigInt(k)*10n**BigInt(n-1));
          expect(BigInt(increment!.exponential)).toBe(BigInt(k)*BigInt(10+k)**BigInt(n-1));
          expect(increment!.linear===increment!.exponential).toBe(k===0||n===1);
          const previous=growthAt(k,n-1);
          for (const kind of ["linear","exponential"] as const) {
            const fraction=relative![kind];
            // Cross-multiply against actual gains and previous values, exactly.
            expect(BigInt(fraction.numerator)*10n*BigInt(previous[kind])).toBe(BigInt(fraction.denominator)*BigInt(increment![kind]));
          }
          expect(relative!.linear.numerator*relative!.exponential.denominator <= relative!.exponential.numerator*relative!.linear.denominator).toBe(true);
          if(n>1 && k>0) expect(relative!.linear.denominator).toBeGreaterThan(growthRelativeRates(k,n-1)!.linear.denominator);
        }
        add=10n*add+BigInt(k)*denominator;
        multiply*=BigInt(10+k);
        denominator*=10n;
      }
    }
  });

  it("shows exact agreement and divergence on a common scale and preserves the existing witness", () => {
    render(<MemoryRouter><GrowthWitnessLab/></MemoryRouter>);
    const lesson=within(screen.getByRole("region",{name:"Linear and exponential growth"}));
    const rate=lesson.getByRole("slider",{name:/Growth rate/});
    const step=lesson.getByRole("slider",{name:/Number of steps/});
    expect(lesson.getByTestId("linear-value")).toHaveTextContent("4.000");
    expect(lesson.getByTestId("exponential-value")).toHaveTextContent("11.391");
    fireEvent.click(lesson.getByRole("button",{name:"Step 2"}));
    expect(lesson.getByTestId("growth-gap")).toHaveTextContent("0.250");
    expect(lesson.getByTestId("linear-gain")).toHaveTextContent("0.500");
    expect(lesson.getByTestId("exponential-gain")).toHaveTextContent("0.750");
    expect(lesson.getByTestId("linear-relative-rate")).toHaveTextContent("33.3%");
    expect(lesson.getByTestId("exponential-relative-rate")).toHaveTextContent("50.0%");
    expect(lesson.getByTestId("exponential-relative-bar")).toHaveStyle({width:"50%"});
    fireEvent.click(lesson.getByRole("button",{name:"Step 1"}));
    expect(lesson.getByTestId("linear-relative-rate")).toHaveTextContent("50.0%");
    expect(lesson.getByTestId("exponential-relative-rate")).toHaveTextContent("50.0%");
    fireEvent.click(lesson.getByRole("button",{name:"Step 2"}));
    expect(lesson.getByTestId("latest-linear-segment")).toHaveAttribute("d",expect.stringMatching(/^M70 .* L96 /));
    expect(lesson.getByTestId("latest-exponential-segment")).toHaveAttribute("d",expect.stringMatching(/^M70 .* L96 /));
    expect(lesson.getByTestId("exponential-marker")).toHaveAttribute("cx","96");
    fireEvent.change(rate,{target:{value:"0"}});
    expect(lesson.getByTestId("linear-path").getAttribute("d")).toEqual(lesson.getByTestId("exponential-path").getAttribute("d"));
    expect(lesson.getByText("The two values are exactly equal.")).toBeInTheDocument();
    expect(lesson.getByTestId("linear-gain")).toHaveTextContent("0.000");
    expect(lesson.getByTestId("exponential-gain")).toHaveTextContent("0.000");
    expect(lesson.getByTestId("linear-relative-rate")).toHaveTextContent("0.0%");
    expect(lesson.getByTestId("exponential-relative-rate")).toHaveTextContent("0.0%");
    expect(lesson.getByText(/Equal gains this step/)).toBeInTheDocument();
    fireEvent.change(rate,{target:{value:"10"}});
    fireEvent.change(step,{target:{value:"10"}});
    expect(lesson.getByTestId("exponential-value")).toHaveTextContent("1024.000");
    expect(lesson.getByTestId("linear-value")).toHaveTextContent("11.000");
    expect(lesson.getByTestId("linear-relative-rate")).toHaveTextContent("10.0%");
    expect(lesson.getByTestId("exponential-relative-rate")).toHaveTextContent("100.0%");
    expect(lesson.getByTestId("exponential-relative-bar")).toHaveStyle({width:"100%"});
    expect(lesson.getByTestId("exponential-marker")).toHaveAttribute("cy","26");
    fireEvent.click(lesson.getByRole("button",{name:"Step 0"}));
    expect(lesson.getByTestId("growth-gap")).toHaveTextContent("0.000");
    expect(lesson.queryByTestId("latest-linear-segment")).not.toBeInTheDocument();
    expect(lesson.queryByTestId("latest-exponential-segment")).not.toBeInTheDocument();
    expect(lesson.getByText("No gain yet: step 0 is the starting value.")).toBeInTheDocument();
    expect(lesson.queryByTestId("linear-relative-rate")).not.toBeInTheDocument();
    expect(lesson.queryByTestId("exponential-relative-rate")).not.toBeInTheDocument();
    fireEvent.click(lesson.getByRole("button",{name:"Reset"}));
    expect(rate).toHaveValue("5");
    expect(step).toHaveValue("6");
    expect(lesson.getByTestId("linear-relative-rate")).toHaveTextContent("14.3%");
    expect(lesson.getByTestId("exponential-relative-rate")).toHaveTextContent("50.0%");
    expect(screen.getByRole("slider",{name:/Path angle/})).toHaveValue("0");
  });
});
