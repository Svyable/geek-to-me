import { useCallback } from "react";
import { type GreekLetter, getDomainColor } from "@/data/greekLetters";

interface DomainTagProps {
  tag: string;
}

export function DomainTag({ tag }: DomainTagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-foreground/90 ${getDomainColor(tag)} bg-opacity-20`}
    >
      {tag}
    </span>
  );
}

interface FormulaBlockProps {
  formula: string;
}

export function FormulaBlock({ formula }: FormulaBlockProps) {
  return (
    <div className="bg-formula rounded-md px-3 py-2 font-glyph text-sm">
      {formula}
    </div>
  );
}

interface AudioButtonProps {
  letter: GreekLetter;
}

export function AudioButton({ letter }: AudioButtonProps) {
  const handlePlay = useCallback(() => {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(letter.audioText);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  }, [letter.audioText]);

  return (
    <button
      className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 active:scale-95"
      onClick={handlePlay}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="5 3 19 12 5 21 5 3" />
      </svg>
      Play pronunciation
    </button>
  );
}
