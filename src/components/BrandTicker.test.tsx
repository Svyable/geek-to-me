import { afterEach, describe, expect, it, vi } from "vitest";
import type { CSSProperties, ReactNode } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import BrandTicker from "./BrandTicker";

const flags = vi.hoisted(() => ({ reduced: false }));
// Test the actual timer/control behavior without waiting on animation frames.
vi.mock("framer-motion", async () => {
  const React = await import("react");
  const wrap = (tag: "div" | "p") => ({ children, className, style }: { children?: ReactNode; className?: string; style?: CSSProperties }) =>
    React.createElement(tag, { className, style }, children);
  return {
    motion: { div: wrap("div"), p: wrap("p") },
    AnimatePresence: ({ children }: { children?: ReactNode }) => React.createElement(React.Fragment, null, children),
    useReducedMotion: () => flags.reduced,
  };
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  flags.reduced = false;
});

describe("decorative logogram motion", () => {
  it("retains the default three-second sequence, pauses and resumes by choice", () => {
    vi.useFakeTimers();
    const { rerender } = render(<BrandTicker />);
    expect(screen.getByText("alpha to infinity")).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(3000));
    expect(screen.getByText("sum equals all")).toBeInTheDocument();
    rerender(<BrandTicker paused />);
    act(() => vi.advanceTimersByTime(9000));
    expect(screen.getByText("sum equals all")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Next logogram/ }));
    expect(screen.getByText("change composed with gradient")).toBeInTheDocument();
    rerender(<BrandTicker />);
    act(() => vi.advanceTimersByTime(3000));
    expect(screen.getByText("pi direct sum euler")).toBeInTheDocument();
  });

  it("stays still when reduced motion is requested, while allowing manual selection", () => {
    flags.reduced = true;
    vi.useFakeTimers();
    render(<BrandTicker />);
    act(() => vi.advanceTimersByTime(9000));
    expect(screen.getByText("alpha to infinity")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Next logogram/ }));
    expect(screen.getByText("sum equals all")).toBeInTheDocument();
  });
});
