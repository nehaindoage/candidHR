import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Btn, Reveal } from "@/components/landing/Landing";
import { Cta, PageFrame } from "@/components/new-pages/NewPages";
import { SectionHead } from "@/components/site/SectionHead";
import { DETAILS } from "./details";
import { HeroPanel } from "./HeroPanel";
import { PAGES } from "./pages";

export function InfoPage({ slug }: { slug: string }) {
  const p = PAGES[slug]!;
  const d = DETAILS[slug]!;
  const sides = ["Resources", "Company"].includes(p.eyebrow)
    ? ["Common habit", "Better approach"]
    : ["Without it", "With CandidHR.ai"];
  if (slug === "glossary") sides.splice(0, 2, "Term", "Meaning");
  return (
    <PageFrame>
      <section className="relative overflow-hidden bg-surface py-16 md:py-24">
        <div className="aurora">
          <div className="blob b1" />
          <div className="blob b2" />
          <div className="blob b3" />
        </div>
        <div className="grid-fade" />
        <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <span className="eyebrow">{p.eyebrow}</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] text-ink sm:text-5xl">
              {p.title} <span className="text-gradient">{p.accent}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{p.lead}</p>
            <div className="mt-8">
              <Btn>
                Book a demo <ArrowRight className="h-4 w-4" />
              </Btn>
            </div>
          </Reveal>
          <HeroPanel kind={d.kind} title={d.panel} rows={d.rows} />
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-[1240px] px-6">
          <SectionHead eyebrow={p.eyebrow} title={p.heading} />
          <div className="grid gap-5 md:grid-cols-3">
            {p.cards.map(([title, text]) => (
              <Reveal key={title}>
                <article className="h-full rounded-2xl border border-border bg-card p-7">
                  <CheckCircle2 className="h-6 w-6 text-teal" />
                  <h3 className="mt-5 text-xl font-extrabold text-ink">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          {p.steps && (
            <ol className="mt-12 grid gap-5 md:grid-cols-3">
              {p.steps.map((step, i) => (
                <li key={step} className="flex items-center gap-4 rounded-2xl bg-surface p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-soft font-extrabold text-violet">
                    {i + 1}
                  </span>
                  <span className="font-bold text-ink">{step}</span>
                </li>
              ))}
            </ol>
          )}
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <span className="text-sm font-bold text-ink">Explore next</span>
            {p.related.map(([label, to]) => (
              <Link
                key={to}
                to={to}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-bold text-ink transition hover:border-violet hover:text-violet"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-surface py-20">
        <div className="mx-auto max-w-[1240px] px-6">
          <SectionHead eyebrow={p.eyebrow} title="What changes" />
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <div className="grid grid-cols-2 gap-4 border-b border-border p-5 font-extrabold text-ink">
              <span>{sides[0]}</span>
              <span className="text-violet">{sides[1]}</span>
            </div>
            {d.compare.map(([before, after]) => (
              <div
                key={before}
                className="grid grid-cols-2 gap-4 border-b border-border p-5 text-sm last:border-0"
              >
                <span className="text-muted-foreground">{before}</span>
                <span className="font-semibold text-ink">{after}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHead center eyebrow="FAQ" title="Common questions" />
          {d.faqs.map(([q, a]) => (
            <details key={q} className="mb-3 rounded-2xl border border-border bg-card p-5">
              <summary className="cursor-pointer font-bold text-ink">{q}</summary>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>
      <Cta />
    </PageFrame>
  );
}
