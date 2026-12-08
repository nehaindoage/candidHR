import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  ClipboardCheck,
  Factory,
  HeartPulse,
  Landmark,
  Layers3,
  Lightbulb,
  Search,
  Sparkles,
  Users,
  Video,
  RotateCcw,
  Calculator,
  GraduationCap,
  ShoppingBag,
  Truck,
  Cpu,
  Target,
  TrendingUp,
  BrainCircuit,
  Handshake,
} from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { SectionHead } from "@/components/site/SectionHead";
import { Btn, Reveal } from "@/components/landing/Landing";
import { LOGOS, RESULTS } from "@/components/landing/data";

const wrap = "mx-auto max-w-[1240px] px-6";
const industries = [
  {
    slug: "technology",
    title: "Technology",
    icon: Cpu,
    desc: "Find engineering, product and IT talent with a consistent, skills-led process.",
    challenge:
      "Specialist skills are difficult to validate and technical roles attract large, varied applicant pools.",
    solve:
      "Bring resume matching, technical assessments and structured video interviews into one hiring workflow.",
    features: [
      "Technical and coding assessments",
      "Skills-based candidate ranking",
      "Automated first-round interviews",
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    icon: HeartPulse,
    desc: "Support high-volume hiring across clinical, operational and specialist roles.",
    challenge:
      "Healthcare teams often need to assess many applicants while maintaining consistent role requirements.",
    solve:
      "Standardize early-stage screening and assessments so teams can focus on qualified candidates.",
    features: [
      "Role-based screening criteria",
      "Structured candidate evaluation",
      "Consistent interview workflows",
    ],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing",
    icon: Factory,
    desc: "Coordinate hiring across plants, shifts and operational teams.",
    challenge:
      "Multiple locations and recurring vacancies can make candidate review difficult to scale.",
    solve:
      "Centralize applicant screening and early evaluation across recurring and high-volume roles.",
    features: [
      "High-volume applicant screening",
      "Repeatable role workflows",
      "Centralized shortlists",
    ],
  },
  {
    slug: "financial-services",
    title: "Financial Services",
    icon: Landmark,
    desc: "Build repeatable hiring workflows for analytical, operational and client-facing roles.",
    challenge: "Hiring teams need consistent evaluation across a broad mix of roles and skills.",
    solve:
      "Use structured screening and assessments to compare applicants against role-specific criteria.",
    features: [
      "Consistent screening criteria",
      "Assessment-led evaluation",
      "ATS-connected workflows",
    ],
  },
  {
    slug: "retail",
    title: "Retail & E-commerce",
    icon: ShoppingBag,
    desc: "Move quickly on store, customer support and operations hiring.",
    challenge: "Seasonal demand and distributed locations create bursts of applications.",
    solve: "Streamline early-stage evaluation and keep candidate progress visible to hiring teams.",
    features: [
      "High-volume screening",
      "Automated candidate communication workflows",
      "Ranked shortlists",
    ],
  },
  {
    slug: "education",
    title: "Education",
    icon: GraduationCap,
    desc: "Evaluate educators, administrators and early-career talent consistently.",
    challenge:
      "Hiring cycles can involve large applicant groups and varied qualification requirements.",
    solve: "Combine structured screening and role-relevant assessments in a consistent workflow.",
    features: [
      "Qualification-focused screening",
      "Structured assessments",
      "Comparable candidate insights",
    ],
  },
  {
    slug: "logistics",
    title: "Logistics",
    icon: Truck,
    desc: "Support recurring frontline, operations and specialist recruitment.",
    challenge:
      "Distributed teams and time-sensitive vacancies create pressure on recruiter capacity.",
    solve: "Automate repetitive early-stage tasks and bring shortlisted candidates together.",
    features: ["Repeatable hiring workflows", "Applicant ranking", "Centralized candidate review"],
  },
  {
    slug: "professional-services",
    title: "Professional Services",
    icon: BriefcaseBusiness,
    desc: "Identify the right mix of specialist skills and client-ready experience.",
    challenge: "Roles can require nuanced experience, communication and domain expertise.",
    solve:
      "Evaluate candidates against defined role criteria with structured assessments and interviews.",
    features: ["Role-specific screening", "Skills assessment", "Structured interviews"],
  },
];

function PageHero({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-surface py-16 md:py-24">
      <div className="aurora">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
      </div>
      <div className="grid-fade" />
      <div className={`${wrap} relative`}>
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold leading-[1.08] text-ink sm:text-5xl md:text-[60px]">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{lead}</p>
          {children}
        </Reveal>
      </div>
    </section>
  );
}
function PageFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav />
      <main>{children}</main>
      <Footer />
    </>
  );
}
function Cta({
  title = "Make your next hire a smarter one.",
  lead = "See how CandidHR.ai can help your team spend less time screening and more time meeting the right candidates.",
}: {
  title?: string;
  lead?: string;
}) {
  return (
    <section className="py-20">
      <div className={`${wrap}`}>
        <div className="relative overflow-hidden rounded-3xl bg-ink px-7 py-14 text-center text-ink-foreground md:px-16">
          <div className="absolute -right-20 -top-32 h-72 w-72 rounded-full border-[35px] border-white/5" />
          <div className="relative mx-auto max-w-2xl">
            <span className="eyebrow !text-teal">CandidHR.ai</span>
            <h2 className="mt-5 text-3xl font-extrabold md:text-5xl">{title}</h2>
            <p className="mt-5 leading-7 text-white/70">{lead}</p>
            <div className="mt-8 flex justify-center">
              <Btn>
                Book a demo <ArrowRight className="h-4 w-4" />
              </Btn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CustomerStoriesPage() {
  const [industry, setIndustry] = useState("All industries");
  const stories = RESULTS.map((r, i) => ({
    ...r,
    industry: i === 0 ? "Technology" : "Professional Services",
  }));
  const filtered = stories.filter((s) => industry === "All industries" || s.industry === industry);
  return (
    <PageFrame>
      <PageHero
        eyebrow="Customer stories"
        title={
          <>
            Real hiring challenges. <span className="text-gradient">Measurable outcomes.</span>
          </>
        }
        lead="See how teams use CandidHR.ai to move from application volume to qualified shortlists."
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Btn>
            Book a demo <ArrowRight className="h-4 w-4" />
          </Btn>
          <Btn variant="ghost" href="#stories">
            Explore customer stories
          </Btn>
        </div>
      </PageHero>
      <section className="py-14">
        <div className={wrap}>
          <Reveal>
            <p className="eyebrow text-center">Teams that work with CandidHR</p>
            <div className="mt-8 grid grid-cols-2 items-center gap-8 sm:grid-cols-4 lg:grid-cols-8">
              {LOGOS.map((l) => (
                <div
                  key={l.n}
                  className="flex h-16 items-center justify-center rounded-xl border border-border bg-card p-3"
                >
                  <img
                    src={l.s}
                    alt={l.n}
                    className="max-h-10 max-w-full object-contain"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
      <section id="stories" className="bg-surface py-20">
        <div className={wrap}>
          <SectionHead
            eyebrow="Customer results"
            title={
              <>
                Outcomes that <span className="text-violet">speak for themselves.</span>
              </>
            }
            lead="Explore published customer outcomes and feedback from hiring teams."
          />
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <label htmlFor="story-industry" className="text-sm font-semibold text-ink">
              Filter by industry
            </label>
            <select
              id="story-industry"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="h-11 rounded-full border border-border bg-card px-4 text-sm text-ink outline-none focus:ring-2 focus:ring-violet"
            >
              <option>All industries</option>
              <option>Technology</option>
              <option>Professional Services</option>
            </select>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            {filtered.map((r, i) => (
              <Reveal
                key={r.company}
                delay={i * 0.06}
                className="rounded-3xl border border-border bg-card p-7 shadow-soft md:p-9"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-violet-soft px-3 py-1.5 text-xs font-bold text-violet">
                    {r.industry}
                  </span>
                  <span className="text-sm font-semibold text-muted-foreground">{r.company}</span>
                </div>
                <h3 className="mt-6 text-2xl font-extrabold leading-tight text-ink">
                  {r.headline}
                </h3>
                <div className="mt-7 grid grid-cols-3 gap-3 border-y border-border py-5">
                  {r.stats.map((s) => (
                    <div key={s.l}>
                      <div className="text-2xl font-extrabold text-violet">{s.v}</div>
                      <div className="mt-1 text-xs leading-5 text-muted-foreground">{s.l}</div>
                    </div>
                  ))}
                </div>
                <blockquote className="mt-6 text-sm leading-7 text-muted-foreground">
                  “{r.quote}”
                </blockquote>
                <div className="mt-5 text-sm font-bold text-ink">
                  {r.who}
                  <span className="block pt-1 text-xs font-medium text-muted-foreground">
                    {r.role}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Cta title="Ready to create your own hiring success story?" />
    </PageFrame>
  );
}

export function IndustriesPage() {
  return (
    <PageFrame>
      <PageHero
        eyebrow="Industries"
        title={
          <>
            Recruitment workflows built for{" "}
            <span className="text-gradient">the way your industry hires.</span>
          </>
        }
        lead="Every industry has different roles, applicant volumes and evaluation needs. CandidHR.ai helps teams bring sourcing, screening, assessments and interviews into one connected workflow."
      >
        <div className="mt-8">
          <Btn href="#industry-list">
            Explore industries <ArrowRight className="h-4 w-4" />
          </Btn>
        </div>
      </PageHero>
      <section id="industry-list" className="py-20">
        <div className={wrap}>
          <SectionHead
            eyebrow="Explore by industry"
            title={
              <>
                A more focused way to <span className="text-violet">find the right talent.</span>
              </>
            }
            lead="Choose an industry to explore common hiring challenges and how CandidHR.ai can support your team."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.slug}
                  delay={(i % 4) * 0.04}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-violet hover:shadow-soft"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-violet-soft text-violet">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{item.desc}</p>
                  <a
                    href={`/industries/${item.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-violet"
                  >
                    Explore industry{" "}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </a>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
      <section className="bg-surface py-20">
        <div className={wrap}>
          <SectionHead
            eyebrow="One connected workflow"
            title="Built around the realities of hiring"
            lead="Whether you're hiring specialists or managing high-volume roles, use a consistent process across the candidate journey."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                i: Search,
                t: "Find relevant talent",
                d: "Source and identify candidates against role requirements.",
              },
              {
                i: ClipboardCheck,
                t: "Evaluate consistently",
                d: "Screen resumes and assess skills using structured criteria.",
              },
              {
                i: Video,
                t: "Move faster to interviews",
                d: "Use automated video interviews to help prepare a qualified shortlist.",
              },
            ].map((x) => {
              const I = x.i;
              return (
                <div key={x.t} className="rounded-2xl border border-border bg-card p-7">
                  <I className="h-7 w-7 text-violet" />
                  <h3 className="mt-5 font-bold text-ink">{x.t}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{x.d}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className={wrap}>
          <SectionHead eyebrow="Customer outcomes" title="Results from real hiring teams" />
          <div className="grid gap-5 md:grid-cols-2">
            {RESULTS.map((r) => (
              <div key={r.company} className="rounded-2xl border border-border bg-card p-7">
                <p className="text-sm font-semibold text-violet">{r.company}</p>
                <h3 className="mt-3 text-xl font-bold text-ink">{r.headline}</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">“{r.quote}”</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </PageFrame>
  );
}

type IndustryData = (typeof industries)[number];
export function IndustryDetailPage({ slug = "technology" }: { slug?: string }) {
  const item = industries.find((x) => x.slug === slug) ?? industries[0]!;
  const Icon = item.icon;
  const steps = [
    "Define role requirements",
    "Source and screen applicants",
    "Assess relevant skills",
    "Interview shortlisted candidates",
  ];
  return (
    <PageFrame>
      <section className="border-b border-border bg-surface py-5">
        <div className={`${wrap} text-sm text-muted-foreground`}>
          <a href="/" className="hover:text-violet">
            Home
          </a>
          <span className="mx-2">/</span>
          <a href="/industries" className="hover:text-violet">
            Industries
          </a>
          <span className="mx-2">/</span>
          <span className="font-semibold text-ink">{item.title}</span>
        </div>
      </section>
      <PageHero
        eyebrow={`${item.title} hiring`}
        title={
          <>
            A smarter hiring workflow for{" "}
            <span className="text-gradient">{item.title.toLowerCase()} teams.</span>
          </>
        }
        lead={item.desc}
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <Btn>
            Book a demo <ArrowRight className="h-4 w-4" />
          </Btn>
          <Btn variant="ghost" href="/industries">
            All industries
          </Btn>
        </div>
      </PageHero>
      <section className="py-20">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
          <div>
            <span className="eyebrow">The hiring challenge</span>
            <h2 className="mt-4 text-3xl font-extrabold text-ink md:text-4xl">
              Hiring in {item.title.toLowerCase()} comes with its own demands.
            </h2>
            <p className="mt-5 leading-7 text-muted-foreground">{item.challenge}</p>
          </div>
          <div className="rounded-3xl border border-border bg-surface p-8">
            <Icon className="h-8 w-8 text-violet" />
            <h3 className="mt-5 text-xl font-bold text-ink">How CandidHR.ai helps</h3>
            <p className="mt-3 leading-7 text-muted-foreground">{item.solve}</p>
          </div>
        </div>
      </section>
      <section className="bg-surface py-20">
        <div className={wrap}>
          <SectionHead
            eyebrow="Platform capabilities"
            title={
              <>
                Tools for a more consistent <span className="text-violet">hiring process.</span>
              </>
            }
          />
          <div className="grid gap-4 md:grid-cols-3">
            {item.features.map((f, i) => (
              <div key={f} className="rounded-2xl border border-border bg-card p-6">
                <CheckCircle2 className="h-6 w-6 text-teal" />
                <h3 className="mt-4 font-bold text-ink">{f}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Bring this capability into your existing recruitment workflow with CandidHR.ai.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className={wrap}>
          <SectionHead eyebrow="The workflow" title="From application to shortlist" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s} className="rounded-2xl border border-border p-6">
                <div className="text-sm font-extrabold text-violet">0{i + 1}</div>
                <h3 className="mt-3 font-bold text-ink">{s}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-surface py-20">
        <div className={wrap}>
          <SectionHead eyebrow="Frequently asked questions" title={`Hiring in ${item.title}`} />
          <div className="mx-auto max-w-3xl divide-y divide-border rounded-2xl border border-border bg-card px-6">
            {[
              {
                q: `Can CandidHR.ai support ${item.title.toLowerCase()} hiring?`,
                a: "CandidHR.ai supports sourcing, screening, assessments and video interviews that teams can adapt to their role requirements.",
              },
              {
                q: "Can we use our existing ATS?",
                a: "CandidHR.ai is designed to work with existing hiring systems through ATS integrations.",
              },
              {
                q: "Can the workflow be adapted for different roles?",
                a: "Yes. Hiring teams can configure role requirements and evaluation criteria for different openings.",
              },
            ].map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-ink">
                  {f.q}
                  <ChevronDown className="h-4 w-4 shrink-0 transition group-open:rotate-180" />
                </summary>
                <p className="mt-3 pr-8 text-sm leading-7 text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <Cta title={`Build a better ${item.title.toLowerCase()} hiring workflow.`} />
    </PageFrame>
  );
}

const COST_FIELDS = [
  ["internal", "Internal recruitment costs", "Recruiter salaries, time and internal resources"],
  ["external", "External recruitment costs", "External sourcing and hiring services"],
  ["advertising", "Advertising & job board expenses", "Job postings and advertising spend"],
  ["agency", "Recruitment agency expenses", "Agency fees and placement charges"],
  ["other", "Other hiring expenses", "Travel, tools and additional costs"],
] as const;
type CostKey = (typeof COST_FIELDS)[number][0];
export function CostPerHirePage() {
  const [hires, setHires] = useState("10");
  const [costs, setCosts] = useState<Record<CostKey, string>>({
    internal: "",
    external: "",
    advertising: "",
    agency: "",
    other: "",
  });
  const total = useMemo(
    () => Object.values(costs).reduce((sum, v) => sum + (Number(v) || 0), 0),
    [costs],
  );
  const count = Number(hires);
  const perHire = count > 0 ? total / count : 0;
  const money = (n: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    }).format(n);
  const reset = () => {
    setHires("10");
    setCosts({ internal: "", external: "", advertising: "", agency: "", other: "" });
  };
  return (
    <PageFrame>
      <PageHero
        eyebrow="Cost per hire calculator"
        title={
          <>
            Understand what every hire <span className="text-gradient">really costs.</span>
          </>
        }
        lead="Add your recruitment expenses to estimate your total hiring cost and average cost per hire. Use the result as a starting point for reviewing your recruitment spend."
      />
      <section className="py-16 md:py-20">
        <div className={`${wrap} grid items-start gap-8 lg:grid-cols-[1.2fr_.8fr]`}>
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-9">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-soft text-violet">
                <Calculator className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-ink">Your hiring expenses</h2>
                <p className="text-sm text-muted-foreground">
                  Enter amounts in your preferred reporting currency.
                </p>
              </div>
            </div>
            <div className="mt-8">
              <label htmlFor="hires" className="mb-2 block text-sm font-bold text-ink">
                Number of hires
              </label>
              <input
                id="hires"
                type="number"
                min="0"
                step="1"
                value={hires}
                onChange={(e) => setHires(e.target.value)}
                className="h-12 w-full rounded-xl border border-input bg-background px-4 text-ink outline-none focus:ring-2 focus:ring-violet"
                placeholder="e.g. 10"
              />
            </div>
            <div className="mt-7 space-y-5">
              {COST_FIELDS.map(([key, label, help]) => (
                <div key={key}>
                  <label htmlFor={key} className="mb-1.5 block text-sm font-bold text-ink">
                    {label}
                  </label>
                  <p className="mb-2 text-xs text-muted-foreground">{help}</p>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                      $
                    </span>
                    <input
                      id={key}
                      type="number"
                      min="0"
                      step="0.01"
                      value={costs[key]}
                      onChange={(e) => setCosts((old) => ({ ...old, [key]: e.target.value }))}
                      className="h-12 w-full rounded-xl border border-input bg-background pl-8 pr-4 text-ink outline-none focus:ring-2 focus:ring-violet"
                      placeholder="0.00"
                    />
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={reset}
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-muted-foreground transition hover:text-violet"
            >
              <RotateCcw className="h-4 w-4" /> Reset calculator
            </button>
          </div>
          <div className="space-y-5 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-ink p-7 text-white shadow-lift md:p-9">
              <span className="text-xs font-bold uppercase tracking-[.18em] text-white/60">
                Your estimate
              </span>
              <div className="mt-7">
                <p className="text-sm text-white/70">Total recruitment cost</p>
                <p className="mt-2 break-words text-3xl font-extrabold md:text-4xl">
                  {money(total)}
                </p>
              </div>
              <div className="my-7 border-t border-white/15" />
              <div>
                <p className="text-sm text-white/70">Average cost per hire</p>
                <p className="mt-2 break-words text-4xl font-extrabold text-teal md:text-5xl">
                  {count > 0 ? money(perHire) : "—"}
                </p>
                <p className="mt-3 text-xs text-white/60">
                  {count > 0
                    ? `Based on ${count} ${count === 1 ? "hire" : "hires"}`
                    : "Enter a number of hires greater than zero to calculate."}
                </p>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-6">
              <div className="flex items-center gap-2 font-bold text-ink">
                <CircleDollarSign className="h-5 w-5 text-violet" /> Calculation
              </div>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Total recruitment cost = internal + external + advertising + agency + other
                expenses.
              </p>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                Cost per hire = total recruitment cost ÷ number of hires.
              </p>
            </div>
            <Btn href="/book-a-demo">
              Discuss your hiring workflow <ArrowRight className="h-4 w-4" />
            </Btn>
          </div>
        </div>
      </section>
      <Cta title="Want to make your recruitment spend go further?" />
    </PageFrame>
  );
}

// const images = {
//   hero: "https://www.candidhr.ai/wp-content/uploads/2026/12/human-centered-decision-sec-img-8nQdmk4s.png",
//   founderSection:
//     "https://www.candidhr.ai/wp-content/uploads/2026/12/meet-our-founder-img-BMkBjOpu.png",
//   leadership:
//     "https://www.candidhr.ai/wp-content/uploads/2026/12/leadership_img-TboTM5_1-scaled.png",
//   team: [
//     {
//       name: "Omprakash Maurya",
//       role: "Founder & CEO",
//       image: "https://www.candidhr.ai/wp-content/uploads/2026/12/omprakash_maurya_img-BMNzkfsP.png",
//     },
//     {
//       name: "Nawal Karkal",
//       role: "Director HR & Advisor",
//       image: "https://www.candidhr.ai/wp-content/uploads/2026/12/nawal_karkal_img-dMojA0JW.png",
//     },
//     {
//       name: "Tanvi Nayak",
//       role: "HR & Advisor",
//       image: "https://www.candidhr.ai/wp-content/uploads/2026/12/tanvi_nayak_img-B-3-l1_0.png",
//     },
//     {
//       name: "Rakshat Amin",
//       role: "Lead Architect",
//       image: "https://www.candidhr.ai/wp-content/uploads/2026/12/rakshat_amin_img-BWNYr9VN.png",
//     },
//   ],
//   gallery: [
//     "https://www.candidhr.ai/wp-content/uploads/2026/12/img1-DD0bSp67.png",
//     "https://www.candidhr.ai/wp-content/uploads/2026/12/img2-CFlJIBoJ.png",
//     "https://www.candidhr.ai/wp-content/uploads/2026/12/img3-DvB3skiO.png",
//     "https://www.candidhr.ai/wp-content/uploads/2026/12/img4-DAaUlSiR.png",
//     "https://www.candidhr.ai/wp-content/uploads/2026/12/img5-D8ni9UGM.png",
//     "https://www.candidhr.ai/wp-content/uploads/2026/12/img6-CJnyf-ij.png",
//     "https://www.candidhr.ai/wp-content/uploads/2026/12/img7-Cnh8e70K.png",
//     "https://www.candidhr.ai/wp-content/uploads/2026/12/img8-1U-0-L5J.png",
//   ],
// };

// const values = [
//   {
//     icon: Target,
//     title: "Our Vision",
//     description:
//       "To become a trusted AI intelligence layer that helps organizations identify the right talent faster and hire smarter.",
//   },
//   {
//     icon: Lightbulb,
//     title: "Our Future",
//     description:
//       "As AI reshapes recruitment, we're building technology that reduces screening effort and helps hiring teams focus on exceptional talent.",
//   },
//   {
//     icon: TrendingUp,
//     title: "Our Impact",
//     description:
//       "AI-powered screening and intelligent hiring workflows help organizations evaluate candidates efficiently and build stronger teams with confidence.",
//   },
// ];

// const capabilities = [
//   {
//     icon: Users,
//     title: "HR Technology",
//     description: "Building smarter solutions for modern recruitment.",
//   },
//   {
//     icon: BrainCircuit,
//     title: "AI & Data",
//     description: "Turning candidate data into meaningful insights.",
//   },
//   {
//     icon: Layers3,
//     title: "Product Innovation",
//     description: "Creating technology that simplifies hiring workflows.",
//   },
//   {
//     icon: Handshake,
//     title: "Customer Success",
//     description: "Helping organizations get more from their hiring process.",
//   },
// ];

// export function AboutUsPage() {
//   return (
//     <PageFrame>
//       <div className="overflow-hidden bg-background text-ink">
//         {/* HERO */}
//         <section className="relative isolate overflow-hidden bg-gradient-to-br from-violet-soft via-surface to-[#e8f8f6] py-16 md:py-24 lg:py-28">
//           <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-violet/15 blur-3xl" />
//           <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-teal/15 blur-3xl" />
//           <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(to_right,#4338ca_1px,transparent_1px),linear-gradient(to_bottom,#4338ca_1px,transparent_1px)] [background-size:44px_44px]" />

//           <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8 lg:gap-16">
//             <div>
//               <span className="eyebrow mb-5 inline-flex">ABOUT CANDIDHR.AI</span>
//               <h1 className="max-w-2xl text-4xl font-bold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
//                 AI-Powered Hiring.
//                 <span className="mt-1 block text-gradient">
//                   Human-Centered Decisions.
//                 </span>
//               </h1>
//               <p className="mt-7 max-w-xl text-base leading-8 text-muted-foreground md:text-lg">
//                 Hiring is often limited by the challenge of finding the right
//                 candidates quickly, consistently, and confidently. CandidHR.ai
//                 helps organizations make faster, smarter, and more confident
//                 hiring decisions through AI-powered screening and structured
//                 candidate evaluation.
//               </p>
//               <div className="mt-9">
//                 <a
//                   href="/request-demo"
//                   className="group inline-flex items-center gap-3 rounded-full bg-violet px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet/20 transition duration-300 hover:-translate-y-0.5 hover:bg-violet/90"
//                 >
//                   Explore Platform
//                   <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
//                 </a>
//               </div>
//             </div>

//             <div className="relative mx-auto w-full max-w-2xl">
//               <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-violet/25 to-teal/25 blur-xl" />
//               <div className="relative aspect-[5/4] overflow-hidden rounded-[1.6rem] border border-white/70 bg-card p-2 shadow-2xl shadow-violet/10">
//                 <img
//                   src={images.hero}
//                   alt="CandidHR.ai team"
//                   className="h-full w-full rounded-[1.2rem] object-cover object-center"
//                   loading="eager"
//                 />
//               </div>
//               <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-border bg-card/95 px-5 py-3 shadow-xl backdrop-blur sm:block">
//                 <p className="text-xs font-semibold text-muted-foreground">CandidHR.ai</p>
//                 <p className="mt-1 text-sm font-bold text-ink">Smarter hiring, together</p>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* VISION / FUTURE / IMPACT */}
//         <section className="bg-background py-16 md:py-24">
//           <div className="mx-auto max-w-7xl px-5 md:px-8">
//             <div className="mb-12 max-w-2xl">
//               <span className="eyebrow">WHAT DRIVES US</span>
//               <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink md:text-4xl">
//                 Building a smarter future for hiring
//               </h2>
//               <p className="mt-4 leading-7 text-muted-foreground">
//                 We believe better hiring starts with better insights, meaningful
//                 technology, and people making informed decisions.
//               </p>
//             </div>

//             <div className="grid gap-5 md:grid-cols-3">
//               {values.map((item, index) => {
//                 const Icon = item.icon;
//                 return (
//                   <div
//                     key={item.title}
//                     className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet/40 hover:shadow-xl hover:shadow-violet/10 md:p-8"
//                   >
//                     <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-violet/5 blur-2xl transition group-hover:bg-violet/10" />
//                     <div className="relative">
//                       <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-soft text-violet ring-1 ring-violet/10">
//                         <Icon size={23} />
//                       </div>
//                       <span className="text-xs font-bold tracking-[0.16em] text-violet">
//                         0{index + 1}
//                       </span>
//                       <h3 className="mt-3 text-xl font-bold text-ink">{item.title}</h3>
//                       <p className="mt-4 text-sm leading-7 text-muted-foreground">
//                         {item.description}
//                       </p>
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </section>

//         {/* FOUNDER */}
//         <section className="bg-surface py-16 md:py-24">
//           <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8 lg:gap-16">
//             <div className="relative mx-auto w-full max-w-lg">
//               <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-violet/20 to-teal/20 blur-xl" />
//               <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/80 bg-card p-2 shadow-xl">
//                 <img
//                   src={images.founderSection}
//                   alt="Meet the founder of CandidHR.ai"
//                   className="h-full w-full rounded-2xl object-cover object-top"
//                   loading="lazy"
//                 />
//               </div>
//             </div>

//             <div>
//               <span className="eyebrow">A MESSAGE FROM OUR FOUNDER</span>
//               <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink md:text-4xl">
//                 Built with a vision to make hiring smarter
//               </h2>
//               <div className="mt-7 space-y-5 text-base leading-8 text-muted-foreground">
//                 <p>
//                   "We started CandidHR.ai with a simple belief: recruiters should
//                   spend less time manually filtering applications and more time
//                   selecting great talent."
//                 </p>
//                 <p>
//                   "Our mission is to build AI that augments human decision-making,
//                   helping organizations streamline early-stage hiring, evaluate
//                   candidates effectively, and make faster, fairer, and more
//                   confident hiring decisions."
//                 </p>
//                 <p>
//                   "As hiring evolves, CandidHR.ai continues to empower recruiters
//                   with intelligent technology that makes candidate evaluation
//                   simpler and hiring more efficient."
//                 </p>
//               </div>
//               <div className="mt-8 border-l-[3px] border-violet pl-5">
//                 <h3 className="font-bold text-ink">Omprakash Maurya</h3>
//                 <p className="mt-1 text-sm text-muted-foreground">
//                   Founder & CEO, CandidHR.ai
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* TEAM */}
//         <section className="bg-background py-16 md:py-24">
//           <div className="mx-auto max-w-7xl px-5 md:px-8">
//             <div className="mx-auto mb-14 max-w-2xl text-center">
//               <span className="eyebrow">THE PEOPLE BEHIND THE VISION</span>
//               <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink md:text-4xl">
//                 Meet the team
//               </h2>
//               <p className="mt-4 leading-7 text-muted-foreground">
//                 A team bringing together experience, technology, and a shared
//                 commitment to making hiring better.
//               </p>
//             </div>

//             <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
//               {images.team.map((person) => (
//                 <div
//                   key={person.name}
//                   className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet/40 hover:shadow-xl hover:shadow-violet/10"
//                 >
//                   <div className="relative aspect-[4/4.5] overflow-hidden bg-violet-soft">
//                     <img
//                       src={person.image}
//                       alt={person.name}
//                       className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
//                       loading="lazy"
//                     />
//                   </div>
//                   <div className="border-t border-border px-5 py-5">
//                     <h3 className="text-base font-bold text-ink">{person.name}</h3>
//                     <p className="mt-1 text-sm text-muted-foreground">{person.role}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* LEADERSHIP */}
//         <section className="overflow-hidden bg-gradient-to-br from-surface via-violet-soft/60 to-surface py-16 md:py-24">
//           <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 md:grid-cols-[1.05fr_.95fr] md:px-8 lg:gap-14">
//             <div>
//               <span className="eyebrow">OUR LEADERSHIP</span>
//               <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink md:text-4xl">
//                 Experience meets innovation
//               </h2>
//               <p className="mt-6 leading-8 text-muted-foreground">
//                 CandidHR.ai is powered by a multidisciplinary team of HR
//                 technology professionals, product specialists, AI engineers, and
//                 customer success experts. Our combined expertise in recruitment,
//                 artificial intelligence, enterprise software, and product
//                 innovation helps us build solutions for the evolving needs of
//                 modern hiring teams.
//               </p>

//               <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
//                 {capabilities.map((item) => {
//                   const Icon = item.icon;
//                   return (
//                     <div
//                       key={item.title}
//                       className="flex gap-3 rounded-xl border border-border bg-card/90 p-4 shadow-sm transition hover:border-violet/40 hover:shadow-md"
//                     >
//                       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-soft text-violet">
//                         <Icon size={20} />
//                       </div>
//                       <div>
//                         <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
//                         <p className="mt-1 text-xs leading-5 text-muted-foreground">
//                           {item.description}
//                         </p>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>

//             <div className="relative mx-auto w-full max-w-xl">
//               <div className="absolute inset-8 rounded-full bg-violet/20 blur-3xl" />
//               <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl border border-white/70 bg-card/60 p-4 shadow-xl backdrop-blur-sm md:p-7">
//                 <img
//                   src={images.leadership}
//                   alt="CandidHR.ai leadership and innovation"
//                   className="h-full w-full object-contain"
//                   loading="lazy"
//                 />
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* COLLABORATION GALLERY */}
//         <section className="bg-background py-16 md:py-24">
//           <div className="mx-auto max-w-7xl px-5 md:px-8">
//             <div className="mx-auto mb-12 max-w-3xl text-center">
//               <span className="eyebrow">BETTER TOGETHER</span>
//               <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-ink md:text-4xl">
//                 Some things are built with technology.
//                 <span className="block text-gradient">
//                   The best ones are built with collaboration.
//                 </span>
//               </h2>
//               <p className="mt-5 leading-7 text-muted-foreground">
//                 Great ideas grow through shared knowledge, teamwork, and the
//                 people who bring them to life.
//               </p>
//             </div>

//             <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
//               {images.gallery.map((image, index) => (
//                 <div
//                   key={image}
//                   className={`group relative overflow-hidden rounded-2xl border border-border bg-surface shadow-sm ${
//                     index === 0 || index === 7 ? "md:col-span-2" : ""
//                   }`}
//                 >
//                   <div className={`aspect-[4/3] ${index === 0 || index === 7 ? "md:aspect-[8/3]" : ""}`}>
//                     <img
//                       src={image}
//                       alt={`CandidHR.ai collaboration and team moment ${index + 1}`}
//                       className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
//                       loading="lazy"
//                     />
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>

//         {/* FINAL CTA */}
//         <section className="bg-surface px-5 py-16 md:px-8 md:py-24">
//           <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#17143d] via-[#30246f] to-[#5144a5] px-6 py-14 text-center text-white shadow-2xl shadow-violet/20 md:px-16 md:py-20">
//             <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border-[45px] border-white/5" />
//             <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-teal/20 blur-3xl" />
//             <div className="relative mx-auto max-w-3xl">
//               <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-teal backdrop-blur">
//                 <Sparkles size={27} />
//               </div>
//               <span className="mt-6 inline-flex text-xs font-bold tracking-[0.2em] text-teal">
//                 THE FUTURE OF HIRING STARTS HERE
//               </span>
//               <h2 className="mt-5 text-3xl font-bold tracking-tight md:text-5xl">
//                 Let's build stronger teams, together.
//               </h2>
//               <p className="mx-auto mt-5 max-w-2xl leading-7 text-white/75">
//                 Discover how CandidHR.ai helps you hire faster, smarter, and with
//                 greater confidence.
//               </p>
//               <div className="mt-9">
//                 <a
//                   href="/request-demo"
//                   className="group inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#30246f] shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-teal hover:text-[#17143d]"
//                 >
//                   Request a Demo
//                   <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
//                 </a>
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>
//     </PageFrame>
//   );
// }

// export default AboutUsPage;

const images = {
  hero: "https://www.candidhr.ai/wp-content/uploads/2026/12/human-centered-decision-sec-img-8nQdmk4s.png",

  founderSection:
    "https://www.candidhr.ai/wp-content/uploads/2026/12/meet-our-founder-img-BMkBjOpu.png",

  team: [
    {
      name: "Omprakash Maurya",
      role: "Founder & CEO",
      image: "https://www.candidhr.ai/wp-content/uploads/2026/12/omprakash_maurya_img-BMNzkfsP.png",
    },
    {
      name: "Nawal Karkal",
      role: "Director HR & Advisor",
      image: "https://www.candidhr.ai/wp-content/uploads/2026/12/nawal_karkal_img-dMojA0JW.png",
    },
    {
      name: "Tanvi Nayak",
      role: "HR & Advisor",
      image: "https://www.candidhr.ai/wp-content/uploads/2026/12/tanvi_nayak_img-B-3-l1_0.png",
    },
    {
      name: "Rakshat Amin",
      role: "Lead Architect",
      image: "https://www.candidhr.ai/wp-content/uploads/2026/12/rakshat_amin_img-BWNYr9VN.png",
    },
  ],

  gallery: [
    "https://www.candidhr.ai/wp-content/uploads/2026/12/img1-DD0bSp67.png",
    "https://www.candidhr.ai/wp-content/uploads/2026/12/img2-CFlJIBoJ.png",
    "https://www.candidhr.ai/wp-content/uploads/2026/12/img3-DvB3skiO.png",
    "https://www.candidhr.ai/wp-content/uploads/2026/12/img4-DAaUlSiR.png",
    "https://www.candidhr.ai/wp-content/uploads/2026/12/img5-D8ni9UGM.png",
    "https://www.candidhr.ai/wp-content/uploads/2026/12/img6-CJnyf-ij.png",
    "https://www.candidhr.ai/wp-content/uploads/2026/12/img7-Cnh8e70K.png",
    "https://www.candidhr.ai/wp-content/uploads/2026/12/img8-1U-0-L5J.png",
  ],
};

const values = [
  {
    icon: Target,
    title: "Our Vision",
    description:
      "To become a trusted AI intelligence layer that helps organizations identify the right talent faster and hire smarter.",
  },
  {
    icon: Lightbulb,
    title: "Our Future",
    description:
      "As AI reshapes recruitment, we're building technology that reduces screening effort and helps hiring teams focus on exceptional talent.",
  },
  {
    icon: TrendingUp,
    title: "Our Impact",
    description:
      "AI-powered screening and intelligent hiring workflows help organizations evaluate candidates efficiently and build stronger teams with confidence.",
  },
];

const capabilities = [
  {
    icon: Users,
    title: "HR Technology",
    description: "Building smarter solutions for modern recruitment.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Data",
    description: "Turning candidate data into meaningful insights.",
  },
  {
    icon: Layers3,
    title: "Product Innovation",
    description: "Creating technology that simplifies hiring workflows.",
  },
  {
    icon: Handshake,
    title: "Customer Success",
    description: "Helping organizations get more from their hiring process.",
  },
];

const galleryLayouts = [
  "md:col-span-2 md:row-span-2",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-2",
  "md:col-span-2 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-1 md:row-span-1",
  "md:col-span-2 md:row-span-1",
];

export function AboutUsPage() {
  return (
    <PageFrame>
      <main className="overflow-hidden bg-background text-ink">
        {/* HERO SECTION */}
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-violet-soft via-surface to-[#e8f8f6] py-16 md:py-24 lg:py-28">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-violet/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-teal/20 blur-3xl" />

          <div className="pointer-events-none absolute inset-0 opacity-[0.035] [background-image:linear-gradient(to_right,#4338ca_1px,transparent_1px),linear-gradient(to_bottom,#4338ca_1px,transparent_1px)] [background-size:44px_44px]" />

          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8 lg:gap-16">
            <Reveal>
              <span className="eyebrow inline-flex">ABOUT CANDIDHR.AI</span>

              <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                AI-Powered Hiring.
                <span className="mt-1 block text-gradient">Human-Centered Decisions.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground md:text-lg">
                Hiring is often limited by the challenge of finding the right candidates quickly,
                consistently, and confidently. CandidHR.ai helps organizations make faster, smarter,
                and more confident hiring decisions through AI-powered screening and structured
                candidate evaluation.
              </p>

              <div className="mt-8">
                <Btn href="/solutions">
                  Explore Platform
                  <ArrowRight className="h-4 w-4" />
                </Btn>
              </div>
            </Reveal>

            {/* HERO IMAGE - CENTERED */}
            <Reveal className="relative mx-auto flex w-full max-w-2xl items-center justify-center">
              <div className="absolute -inset-4" />


               <div className="relative w-full overflow-hidden rounded-[2rem]">
                <div className="aspect-[5/4] overflow-hidden rounded-3xl ">
                  <img
                    src={images.hero}
                    alt="CandidHR.ai team"
                    className="h-full w-full object-cover object-center"
                    loading="eager"
                  />
                </div>
              </div> 

              <div className="absolute -bottom-5 left-5 rounded-2xl border border-border bg-card/95 px-5 py-3 shadow-xl backdrop-blur-md sm:left-8">
                <p className="text-xs font-semibold text-muted-foreground">CandidHR.ai</p>
                <p className="mt-1 text-sm font-bold text-ink">Smarter hiring, together</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* VISION / FUTURE / IMPACT */}
        <section className="bg-background py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mb-12 max-w-2xl">
              <span className="eyebrow">WHAT DRIVES US</span>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
                Building a smarter future for hiring
              </h2>

              <p className="mt-4 leading-7 text-muted-foreground">
                We believe better hiring starts with better insights, meaningful technology, and
                people making informed decisions.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {values.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Reveal
                    key={item.title}
                    delay={index * 0.08}
                    className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet/40 hover:shadow-xl hover:shadow-violet/10 md:p-8"
                  >
                    <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-violet/5 blur-2xl transition group-hover:bg-violet/10" />

                    <div className="relative">
                      <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-soft text-violet ring-1 ring-violet/10">
                        <Icon size={23} />
                      </div>

                      <span className="text-xs font-bold tracking-[0.16em] text-violet">
                        0{index + 1}
                      </span>

                      <h3 className="mt-3 text-xl font-bold text-ink">{item.title}</h3>

                      <p className="mt-4 text-sm leading-7 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* FOUNDER SECTION */}
        <section className="bg-surface py-16 md:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8 lg:gap-16">
            <Reveal className="relative mx-auto w-full max-w-lg">
              <div className="absolute -inset-3 rounded-[2rem] " />

              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                <img
                  src={images.founderSection}
                  alt="Meet the founder of CandidHR.ai"
                  className="h-full w-full rounded-2xl object-cover object-top"
                  loading="lazy"
                />
              </div>
            </Reveal>

            <Reveal>
              <span className="eyebrow">A MESSAGE FROM OUR FOUNDER</span>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
                Built with a vision to make hiring smarter
              </h2>

              <div className="mt-7 space-y-5 text-base leading-8 text-muted-foreground">
                <p>
                  "We started CandidHR.ai with a simple belief: recruiters should spend less time
                  manually filtering applications and more time selecting great talent."
                </p>

                <p>
                  "Our mission is to build AI that augments human decision-making, helping
                  organizations streamline early-stage hiring, evaluate candidates effectively, and
                  make faster, fairer, and more confident hiring decisions."
                </p>

                <p>
                  "As hiring evolves, CandidHR.ai continues to empower recruiters with intelligent
                  technology that makes candidate evaluation simpler and hiring more efficient."
                </p>
              </div>

              <div className="mt-8 border-l-[3px] border-violet pl-5">
                <h3 className="font-bold text-ink">Omprakash Maurya</h3>

                <p className="mt-1 text-sm text-muted-foreground">Founder & CEO, CandidHR.ai</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* TEAM SECTION */}
        <section className="bg-background py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="eyebrow">THE PEOPLE BEHIND THE VISION</span>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
                Meet the team
              </h2>

              <p className="mt-4 leading-7 text-muted-foreground">
                A team bringing together experience, technology, and a shared commitment to making
                hiring better.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {images.team.map((person, index) => (
                <Reveal
                  key={person.name}
                  delay={index * 0.06}
                  className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-violet/40 hover:shadow-xl hover:shadow-violet/10"
                >
                  <div className="relative aspect-[4/4.5] overflow-hidden bg-violet-soft">
                    <img
                      src={person.image}
                      alt={person.name}
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                  </div>

                  <div className="border-t border-border px-5 py-5">
                    <h3 className="text-base font-bold text-ink">{person.name}</h3>

                    <p className="mt-1 text-sm text-muted-foreground">{person.role}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* LEADERSHIP - ANIMATED GRAPHIC */}
        <section className="relative overflow-hidden bg-gradient-to-br from-surface via-violet-soft/50 to-surface py-16 md:py-24">
          <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-violet/10 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-teal/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8 lg:gap-16">
            {/* LEFT CONTENT */}
            <Reveal>
              <span className="eyebrow">OUR LEADERSHIP</span>

              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
                Experience meets innovation
              </h2>

              <p className="mt-6 leading-8 text-muted-foreground">
                CandidHR.ai is powered by a multidisciplinary team of HR technology professionals,
                product specialists, AI engineers, and customer success experts. Our combined
                expertise in recruitment, artificial intelligence, enterprise software, and product
                innovation helps us build solutions for the evolving needs of modern hiring teams.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {capabilities.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.title}
                      className="flex gap-3 rounded-xl border border-border bg-card/90 p-4 shadow-sm transition hover:-translate-y-1 hover:border-violet/40 hover:shadow-md"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-soft text-violet">
                        <Icon size={20} />
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-ink">{item.title}</h3>

                        <p className="mt-1 text-xs leading-5 text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            {/* RIGHT - ANIMATED HIRING INTELLIGENCE VISUAL */}
            <Reveal className="relative mx-auto flex w-full max-w-xl items-center justify-center">
              <div className="relative flex aspect-square w-full max-w-[500px] items-center justify-center overflow-hidden">
                {/* Background glow */}
                {/* <div className="absolute inset-0 bg-gradient-to-br from-violet-soft/70 via-white/50 to-teal/20" /> */}

                <div className="absolute h-72 w-72 rounded-full bg-violet/10 blur-3xl" />

                {/* Outer orbit */}
                <div className="absolute h-[82%] w-[82%] rounded-full border border-dashed border-violet/30 animate-[spin_35s_linear_infinite]" />

                {/* Middle orbit */}
                <div className="absolute h-[62%] w-[62%] rounded-full border border-violet/20 animate-[spin_25s_linear_infinite_reverse]" />

                {/* Inner orbit */}
                <div className="absolute h-[44%] w-[44%] rounded-full border border-dashed border-teal/40 animate-[spin_20s_linear_infinite]" />

                {/* Orbit dots */}
                <div className="absolute left-[14%] top-[28%] h-3 w-3 rounded-full bg-violet shadow-lg shadow-violet/40 animate-pulse" />

                <div className="absolute right-[17%] top-[25%] h-3 w-3 rounded-full bg-teal shadow-lg shadow-teal/40 animate-pulse" />

                <div className="absolute bottom-[18%] left-[25%] h-3 w-3 rounded-full bg-violet shadow-lg shadow-violet/40 animate-pulse" />

                <div className="absolute bottom-[22%] right-[20%] h-3 w-3 rounded-full bg-teal shadow-lg shadow-teal/40 animate-pulse" />

                {/* Central circles */}
                <div className="relative z-10 flex h-44 w-44 items-center justify-center rounded-full bg-gradient-to-br from-[#7665ed] via-[#5944c5] to-[#352779] p-5 text-center shadow-2xl shadow-violet/40 sm:h-52 sm:w-52">
                  <div className="absolute inset-2 rounded-full border border-white/20" />

                  <div className="absolute inset-0 rounded-full bg-white/10 animate-pulse" />

                  <div className="relative">
                    <Sparkles className="mx-auto mb-3 h-7 w-7 text-teal" />

                    <h3 className="text-xl font-extrabold leading-tight text-white sm:text-2xl">
                      Smarter
                      <br />
                      Hiring
                      <br />
                      Together
                    </h3>

                    <p className="mt-2 text-[10px] font-semibold tracking-widest text-white/70">
                      CANDIDHR.AI
                    </p>
                  </div>
                </div>

                {/* Floating labels */}
                <div className="absolute left-[5%] top-[20%] z-20 animate-[float_5s_ease-in-out_infinite] rounded-full border border-violet/20 bg-white px-4 py-2 text-xs font-bold text-violet shadow-lg shadow-violet/10 sm:left-[8%] sm:text-sm">
                  People
                </div>

                <div className="absolute right-[5%] top-[24%] z-20 animate-[float_6s_ease-in-out_infinite] rounded-full border border-violet/20 bg-white px-4 py-2 text-xs font-bold text-violet shadow-lg shadow-violet/10 sm:right-[7%] sm:text-sm">
                  Technology
                </div>

                <div className="absolute bottom-[23%] left-[5%] z-20 animate-[float_5.5s_ease-in-out_infinite] rounded-full border border-teal/30 bg-white px-4 py-2 text-xs font-bold text-violet shadow-lg shadow-teal/10 sm:left-[7%] sm:text-sm">
                  Innovation
                </div>

                <div className="absolute bottom-[20%] right-[5%] z-20 animate-[float_6.5s_ease-in-out_infinite] rounded-full border border-teal/30 bg-white px-4 py-2 text-xs font-bold text-violet shadow-lg shadow-teal/10 sm:right-[7%] sm:text-sm">
                  Impact
                </div>

                {/* Small decorative sparkles */}
                <Sparkles className="absolute left-[27%] top-[11%] h-5 w-5 text-violet/50 animate-pulse" />

                <Sparkles className="absolute bottom-[12%] right-[28%] h-5 w-5 text-teal animate-pulse" />
              </div>
            </Reveal>
          </div>
        </section>

        {/* COLLABORATION GALLERY */}
        <section className="bg-background py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <span className="eyebrow">BETTER TOGETHER</span>

              <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-ink md:text-4xl">
                Some things are built with technology.
                <span className="block text-gradient">
                  The best ones are built with collaboration.
                </span>
              </h2>

              <p className="mt-5 leading-7 text-muted-foreground">
                Great ideas grow through shared knowledge, teamwork, and the people who bring them
                to life.
              </p>
            </div>

            {/* ASYMMETRICAL IMAGE GRID */}
            {/* <div className="grid auto-rows-[125px] grid-cols-2 gap-3 sm:auto-rows-[150px] sm:gap-4 md:grid-cols-4 md:auto-rows-[150px] lg:auto-rows-[175px]">
              {images.gallery.map((image, index) => (
                <div
                  key={image}
                  className={`group relative overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition duration-300 hover:shadow-xl ${galleryLayouts[index]}`}
                >
                  <img
                    src={image}
                    alt={`CandidHR.ai team collaboration moment ${index + 1}`}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    loading="lazy"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17143d]/20 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
                </div>
              ))}
            </div> */}
            <div className="columns-2 gap-3 space-y-3 sm:gap-4 sm:space-y-4 md:columns-3 lg:columns-4">
  {images.gallery.map((image, index) => (
    <div
      key={image}
      className="group relative mb-3 break-inside-avoid overflow-hidden rounded-2xl sm:mb-4"
    >
      <img
        src={image}
        alt={`CandidHR.ai team collaboration moment ${index + 1}`}
        className="block h-auto w-full rounded-2xl object-contain transition-transform duration-700 group-hover:scale-[1.03]"
        loading="lazy"
      />

      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-[#17143d]/20 to-transparent opacity-0 transition duration-300 group-hover:opacity-100" />
    </div>
  ))}
</div>
          </div>
        </section>

        {/* FINAL CTA - USE EXISTING SITE CTA */}
        <Cta
          title="Let's build stronger teams, together."
          lead="Discover how CandidHR.ai helps you hire faster, smarter, and with greater confidence."
        />
      </main>
    </PageFrame>
  );
}

export default AboutUsPage;
