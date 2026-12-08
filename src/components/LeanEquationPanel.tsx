import { motion } from "framer-motion";
import { BadgeCheck, Braces, ExternalLink, FlaskConical } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import { type LeanEquation } from "@/data/leanEquations";
import { useI18n } from "@/i18n/I18nContext";

const resources = [
  {
    id: "mathlib",
    label: "Mathlib",
    url: "https://leanprover-community.github.io/mathlib4_docs/",
  },
  {
    id: "formalConjectures",
    label: "Formal Conjectures",
    url: "https://github.com/google-deepmind/formal-conjectures",
  },
  {
    id: "palomar",
    label: "Palomar",
    url: "https://palomar-registry.org/about",
  },
  {
    id: "tauCeti",
    label: "Tau Ceti",
    url: "https://taucetiproject.org/",
  },
] as const;

interface LeanEquationPanelProps {
  id: string;
  equationName: string;
  lean: LeanEquation;
}

export function LeanEquationPanel({ id, equationName, lean }: LeanEquationPanelProps) {
  const { t } = useI18n();
  const isFormalized = lean.status === "formalized";
  const noteKey = isFormalized
    ? "lean.formalizedNote"
    : lean.status === "starter"
      ? "lean.starterNote"
      : "lean.notTrackedNote";

  return (
    <motion.div
      id={id}
      role="region"
      aria-label={`${t("lean.workspace")}: ${equationName}`}
      initial={{ opacity: 0, y: 12, height: 0 }}
      animate={{ opacity: 1, y: 0, height: "auto" }}
      exit={{ opacity: 0, y: 8, height: 0 }}
      transition={{ duration: 0.25 }}
      className="mt-6 w-full overflow-hidden text-left"
    >
      <div className="rounded-xl border border-border bg-background/80">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 md:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <Braces className="h-4 w-4 shrink-0 text-primary" aria-hidden />
            <div className="min-w-0">
              <h4 className="text-sm font-semibold text-foreground">{t("lean.workspace")}</h4>
              <p className="truncate text-[11px] text-muted-foreground">{equationName}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
                isFormalized
                  ? "border-primary/30 bg-primary/10 text-primary"
                  : "border-border bg-secondary/60 text-muted-foreground"
              }`}
            >
              {isFormalized ? (
                <BadgeCheck className="h-3 w-3" aria-hidden />
              ) : (
                <FlaskConical className="h-3 w-3" aria-hidden />
              )}
              {t(`lean.${lean.status}`)}
            </span>
            <CopyButton value={lean.code} label={t("lean.copyCode")} size="md" />
          </div>
        </div>

        <pre className="max-h-80 overflow-auto border-b border-border bg-secondary/20 px-4 py-4 md:px-5">
          <code className="font-mono text-xs leading-6 text-foreground">{lean.code}</code>
        </pre>

        <div className="space-y-4 px-4 py-4 md:px-5">
          <p className="text-xs leading-relaxed text-muted-foreground">{t(noteKey)}</p>
          {lean.source && (
            <a
              href={lean.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-primary/30 bg-primary/5 px-3 py-2 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
            >
              {t("lean.viewSource")}: {lean.source.label}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          )}

          <div className="border-t border-border pt-4">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              {t("lean.ecosystemTitle")}
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {resources.map((resource) => (
                <a
                  key={resource.id}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-lg border border-border bg-card px-3 py-2.5 transition-colors hover:border-primary/40 hover:bg-secondary/30"
                >
                  <span className="flex items-center justify-between gap-2 text-xs font-semibold text-foreground group-hover:text-primary">
                    {resource.label}
                    <ExternalLink className="h-3 w-3 shrink-0 text-muted-foreground" aria-hidden />
                  </span>
                  <span className="mt-1 block text-[11px] leading-relaxed text-muted-foreground">
                    {t(`lean.resource_${resource.id}`)}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
