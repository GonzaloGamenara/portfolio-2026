import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePreferences } from "../context/preferences";
import { caseStudy } from "../data/caseStudy";

/** Card linking to the professional case study (used on Home and Projects). */
export default function CaseCallout({ compact = false }) {
  const { t } = usePreferences();
  return (
    <Link
      viewTransition
      to="/casos/contaminaciones"
      data-reveal
      className={`group card on-accent flex flex-col gap-4 bg-yellow transition-[transform,box-shadow] duration-200 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-lift sm:flex-row sm:items-center sm:justify-between ${compact ? "p-5" : "p-6 sm:p-8"}`}
    >
      <div>
        <p className="font-mono text-xs font-bold tracking-wide uppercase">{t(caseStudy.eyebrow)}</p>
        <p className={`mt-2 font-mono font-bold ${compact ? "text-xl" : "text-2xl sm:text-3xl"}`}>{t(caseStudy.title)}</p>
        {!compact && <p className="mt-2 max-w-2xl">{t(caseStudy.lead)}</p>}
      </div>
      <span className="btn btn-dark shrink-0">
        {t({ es: "Leer el caso", en: "Read the case" })} <ArrowRight size={16} aria-hidden="true" />
      </span>
    </Link>
  );
}
