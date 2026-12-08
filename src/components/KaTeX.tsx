import { useEffect, useRef } from "react";
import katex from "katex";

interface KaTeXProps {
  math: string;
  display?: boolean;
  className?: string;
}

export default function KaTeX({ math, display = true, className = "" }: KaTeXProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      try {
        katex.render(math, ref.current, {
          displayMode: display,
          throwOnError: false,
          trust: true,
          strict: false,
        });
      } catch {
        if (ref.current) ref.current.textContent = math;
      }
    }
  }, [math, display]);

  return <div ref={ref} className={className} />;
}
