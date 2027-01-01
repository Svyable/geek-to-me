import { useEffect, useRef } from "react";

const GLYPHS = "αβγδεζηθικλμνξπρστυφχψω∂∫∇∑∏∀∃∈∪∩⊂⊕≡≈∞√ΔΣΩΓΛΦΨℏ∮⊗⊥∝∧∨¬⇒⇔∅ℵℤℝℂℕ";

interface MatrixRainProps {
  className?: string;
}

export default function MatrixRain({ className = "" }: MatrixRainProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let columns: number[] = [];
    const fontSize = 14;

    function resize() {
      if (!canvas) return;
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx!.scale(window.devicePixelRatio, window.devicePixelRatio);
      const colCount = Math.floor(canvas.offsetWidth / fontSize);
      columns = Array.from({ length: colCount }, () => Math.random() * -50);
    }

    resize();
    window.addEventListener("resize", resize);

    function draw() {
      if (!canvas || !ctx) return;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;

      ctx.fillStyle = "rgba(7, 11, 20, 0.06)";
      ctx.fillRect(0, 0, w, h);

      ctx.font = `${fontSize}px 'Noto Sans Math', 'Space Mono', monospace`;

      for (let i = 0; i < columns.length; i++) {
        const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        const x = i * fontSize;
        const y = columns[i] * fontSize;

        // Leading character is brighter
        const brightness = Math.random();
        if (brightness > 0.95) {
          ctx.fillStyle = "hsl(187 72% 70% / 0.9)";
        } else if (brightness > 0.8) {
          ctx.fillStyle = "hsl(187 72% 51% / 0.5)";
        } else {
          ctx.fillStyle = "hsl(187 72% 51% / 0.15)";
        }

        ctx.fillText(char, x, y);

        if (y > h && Math.random() > 0.975) {
          columns[i] = 0;
        }
        columns[i] += 0.5;
      }

      animId = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      aria-hidden="true"
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      style={{ opacity: 0.6 }}
    />
  );
}
