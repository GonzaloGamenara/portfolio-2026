import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Mail } from "lucide-react";
import { usePreferences } from "../context/preferences";
import { caseStudy as cs } from "../data/caseStudy";
import usePageMeta from "../hooks/usePageMeta";

const STATUS = {
  prod: { es: "En producción", en: "In production", cls: "bg-green" },
  stage: { es: "En pruebas", en: "In testing", cls: "bg-yellow" },
};

function Chevron() {
  return (
    <span aria-hidden="true" className="hidden shrink-0 font-mono text-xl font-bold sm:block">
      →
    </span>
  );
}

/** Ordered steps drawn as brutalist boxes joined by arrows (wraps to a column on phones). */
function Steps({ steps, accent = "bg-surface" }) {
  const { t } = usePreferences();
  return (
    <ol className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
      {steps.map((step, i) => (
        <li key={t(step)} className="flex items-center gap-3">
          <span className={`on-accent flex items-center gap-2 border-2 border-line px-3 py-2 font-mono text-sm font-bold shadow-sm ${accent}`}>
            <span className="text-xs opacity-60">{String(i + 1).padStart(2, "0")}</span>
            {t(step)}
          </span>
          {i < steps.length - 1 && <Chevron />}
        </li>
      ))}
    </ol>
  );
}

function Figure({ title, caption, children }) {
  return (
    <figure data-reveal className="card p-5 sm:p-6">
      <figcaption className="mb-4">
        <span className="font-mono text-sm font-bold">{title}</span>
        {caption && <span className="mt-1 block text-sm text-muted">{caption}</span>}
      </figcaption>
      {children}
    </figure>
  );
}

export default function CaseStudy() {
  const { t, lang } = usePreferences();
  usePageMeta(t(cs.title), t(cs.lead));
  const L = (es, en) => (lang === "es" ? es : en);

  return (
    <article className="container-page pt-12 pb-24 md:pt-20">
      <Link viewTransition to="/about" className="btn btn-ghost -ml-1 mb-8">
        <ArrowLeft size={16} aria-hidden="true" /> {L("Volver a Trayectoria", "Back to Background")}
      </Link>

      <header className="max-w-3xl">
        <p className="eyebrow">{t(cs.eyebrow)}</p>
        <h1 className="mt-5 text-4xl sm:text-6xl">{t(cs.title)}</h1>
        <p className="mt-5 text-xl leading-relaxed text-muted">{t(cs.lead)}</p>
        <p className="mt-4 inline-block border-2 border-dashed border-line px-3 py-1.5 font-mono text-xs">{t(cs.note)}</p>
      </header>

      <dl data-reveal className="card mt-12 grid grid-cols-2 lg:grid-cols-4">
        {cs.facts.map((f, i) => (
          <div
            key={i}
            className={`flex flex-col gap-1 p-5 ${i % 2 ? "border-l-2 border-line" : ""} ${i > 1 ? "border-t-2 border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l-2" : ""}`}
          >
            <dt className="order-2 text-sm text-muted">{t(f.label)}</dt>
            <dd className="order-1 font-mono text-2xl font-bold break-words sm:text-3xl">{t(f.value)}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_22rem] lg:gap-12">
        <div className="flex flex-col gap-14">
          {cs.sections.map((sec, i) => (
            <section key={sec.id} data-reveal aria-labelledby={`cs-${sec.id}`}>
              <h2 id={`cs-${sec.id}`} className="flex items-baseline gap-3 text-2xl sm:text-3xl">
                <span className="font-mono text-base text-faint">{String(i + 1).padStart(2, "0")}</span>
                {t(sec.title)}
              </h2>
              {t(sec.body).map((p) => (
                <p key={p} className="mt-4 text-lg leading-relaxed text-muted">
                  {p}
                </p>
              ))}
              {sec.list && (
                <ul className="mt-4 space-y-2.5">
                  {t(sec.list).map((item) => (
                    <li key={item} className="flex gap-3 leading-relaxed text-muted">
                      <span aria-hidden="true" className="mt-2 h-2 w-2 shrink-0 border-[1.5px] border-line bg-yellow" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.id === "analisis" && (
                <div className="mt-8">
                  <Figure
                    title={L("Permisos por arquetipo de usuario", "Permissions by user archetype")}
                    caption={L(
                      "Cada perfil combina qué puede hacer con hasta dónde llega. Esquema simplificado.",
                      "Each profile combines what it can do with how far it reaches. Simplified scheme.",
                    )}
                  >
                    <div className="grid items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
                      <div>
                        <p className="mb-2 font-mono text-xs font-bold uppercase">{L("Acción", "Action")}</p>
                        <ul className="flex flex-wrap gap-2">
                          {cs.permissions.actions.map((a) => (
                            <li key={t(a)} className="on-accent border-2 border-line bg-pink px-2.5 py-1 font-mono text-sm font-bold">
                              {t(a)}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <span aria-hidden="true" className="text-center font-mono text-2xl font-bold">×</span>
                      <div>
                        <p className="mb-2 font-mono text-xs font-bold uppercase">{L("Alcance", "Scope")}</p>
                        <ul className="flex flex-wrap gap-2">
                          {cs.permissions.scopes.map((sc) => (
                            <li key={t(sc)} className="on-accent border-2 border-line bg-blue px-2.5 py-1 font-mono text-sm font-bold">
                              {t(sc)}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Figure>
                </div>
              )}

              {sec.id === "solucion" && (
                <div className="mt-8 flex flex-col gap-6">
                  <Figure title={L("Ciclo de vida de un caso", "Lifecycle of a case")}>
                    <Steps steps={cs.flow} accent="bg-yellow" />
                  </Figure>
                  <Figure
                    title={L("Cómo se conectan las piezas", "How the pieces connect")}
                    caption={L("La regla de negocio vive en la base, no en el reporte.", "Business rules live in the database, not in the report.")}
                  >
                    <ol className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
                      {cs.stack.map((p, i) => (
                        <li key={p.name} className="flex items-center gap-3 sm:flex-1">
                          <div className="on-accent flex-1 border-2 border-line bg-green p-3 shadow-sm">
                            <p className="font-mono font-bold">{p.name}</p>
                            <p className="mt-1 text-sm">{t(p.where)}</p>
                          </div>
                          {i < cs.stack.length - 1 && <Chevron />}
                        </li>
                      ))}
                    </ol>
                  </Figure>
                </div>
              )}
            </section>
          ))}
        </div>

        <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
          <section data-reveal className="card p-5">
            <h2 className="text-xl">{L("Cómo trabajo", "How I work")}</h2>
            <p className="mt-2 text-sm text-muted">
              {L("El mismo ciclo para cada módulo, en entregas chicas y verificables.", "The same cycle for every module, in small, verifiable deliveries.")}
            </p>
            <ol className="mt-4 space-y-2">
              {cs.method.map((m, i) => (
                <li key={t(m)} className="flex items-center gap-3 font-mono text-sm font-bold">
                  <span className="on-accent grid h-7 w-7 shrink-0 place-items-center border-2 border-line bg-yellow text-xs">{i + 1}</span>
                  {t(m)}
                </li>
              ))}
            </ol>
            <p className="mt-4 border-t-2 border-line pt-4 text-sm text-muted">{t(cs.ai)}</p>
          </section>
        </div>
      </div>

      <section data-reveal aria-labelledby="cs-more" className="mt-20 border-t-2 border-line pt-14">
        <h2 id="cs-more" className="text-2xl sm:text-3xl">
          {t(cs.more.title)}
        </h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cs.more.items.map((m) => (
            <li key={t(m.title)} className="card flex flex-col p-5">
              <span className={`on-accent w-fit border-2 border-line px-2 py-0.5 font-mono text-xs font-bold ${STATUS[m.status].cls}`}>
                {STATUS[m.status][lang]}
              </span>
              <h3 className="mt-3 text-lg">{t(m.title)}</h3>
              <p className="mt-2 text-muted">{t(m.text)}</p>
            </li>
          ))}
        </ul>
      </section>

      <div data-reveal className="mt-16 flex flex-wrap gap-3">
        <Link viewTransition to="/contact" data-magnetic className="btn btn-primary">
          <Mail size={16} aria-hidden="true" /> {L("Hablemos", "Let's talk")}
        </Link>
        <Link viewTransition to="/projects" className="btn btn-secondary">
          {L("Ver proyectos personales", "See personal projects")} <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
