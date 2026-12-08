import { Link } from "react-router-dom";
import { type GreekLetter, getDomainColor } from "@/data/greekLetters";

interface LetterCardProps {
  letter: GreekLetter;
  index: number;
}

export function LetterCard({ letter, index }: LetterCardProps) {
  return (
    <Link
      to={`/letter/${letter.slug}`}
      className="group relative flex flex-col items-center rounded-xl border border-border bg-card p-5 text-center transition-all duration-300 hover:border-primary/50 card-glow hover:card-glow-hover min-h-[180px]"
      style={{ animationDelay: `${index * 30}ms` }}
    >
      {/* Background echo */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden rounded-xl" aria-hidden>
        <span className="font-glyph text-[7rem] text-primary/[0.04] transition-transform duration-500 group-hover:scale-110">
          {letter.upperChar}
        </span>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-1">
        {/* Upper + Lower side by side */}
        <div className="flex items-baseline gap-3 mb-1">
          <span className="font-glyph text-4xl text-glyph symbol-hero transition-transform duration-300 group-hover:scale-110 leading-none">
            {letter.upperChar}
          </span>
          <span className="font-glyph text-2xl text-glyph-muted leading-none">
            {letter.lowerChar}
          </span>
        </div>

        {/* Cursive if available */}
        {letter.cursiveForm && (
          <span className="font-glyph text-lg text-primary/50 leading-none italic">
            {letter.cursiveForm}
          </span>
        )}

        <div className="text-sm font-medium text-foreground capitalize mt-1.5">
          {letter.nameEn}
        </div>
        <div className="text-[10px] text-muted-foreground">
          /{letter.ipa}/
        </div>

        <div className="flex flex-wrap gap-1 justify-center mt-1.5">
          {letter.domainTags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold text-foreground/90 ${getDomainColor(tag)} bg-opacity-20`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
