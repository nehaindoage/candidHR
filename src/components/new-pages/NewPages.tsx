import type { ReactNode } from "react";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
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
  Plus,
  Minus,
  Check,
  Link2,
  Download,
  Building2,
  Calculator,
  Globe2,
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

export function PageHero({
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
export function PageFrame({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav />
      <main>{children}</main>
      <Footer />
    </>
  );
}
export function Cta({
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
// export function CostPerHirePage() {
//   const [hires, setHires] = useState("10");
//   const [costs, setCosts] = useState<Record<CostKey, string>>({
//     internal: "",
//     external: "",
//     advertising: "",
//     agency: "",
//     other: "",
//   });
//   const total = useMemo(
//     () => Object.values(costs).reduce((sum, v) => sum + (Number(v) || 0), 0),
//     [costs],
//   );
//   const count = Number(hires);
//   const perHire = count > 0 ? total / count : 0;
//   const money = (n: number) =>
//     new Intl.NumberFormat("en-US", {
//       style: "currency",
//       currency: "USD",
//       maximumFractionDigits: 2,
//     }).format(n);
//   const reset = () => {
//     setHires("10");
//     setCosts({ internal: "", external: "", advertising: "", agency: "", other: "" });
//   };
//   return (
//     <PageFrame>
//       <PageHero
//         eyebrow="Cost per hire calculator"
//         title={
//           <>
//             Understand what every hire <span className="text-gradient">really costs.</span>
//           </>
//         }
//         lead="Add your recruitment expenses to estimate your total hiring cost and average cost per hire. Use the result as a starting point for reviewing your recruitment spend."
//       />
//       <section className="py-16 md:py-20">
//         <div className={`${wrap} grid items-start gap-8 lg:grid-cols-[1.2fr_.8fr]`}>
//           <div className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-9">
//             <div className="flex items-center gap-3">
//               <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-soft text-violet">
//                 <Calculator className="h-5 w-5" />
//               </span>
//               <div>
//                 <h2 className="text-xl font-extrabold text-ink">Your hiring expenses</h2>
//                 <p className="text-sm text-muted-foreground">
//                   Enter amounts in your preferred reporting currency.
//                 </p>
//               </div>
//             </div>
//             <div className="mt-8">
//               <label htmlFor="hires" className="mb-2 block text-sm font-bold text-ink">
//                 Number of hires
//               </label>
//               <input
//                 id="hires"
//                 type="number"
//                 min="0"
//                 step="1"
//                 value={hires}
//                 onChange={(e) => setHires(e.target.value)}
//                 className="h-12 w-full rounded-xl border border-input bg-background px-4 text-ink outline-none focus:ring-2 focus:ring-violet"
//                 placeholder="e.g. 10"
//               />
//             </div>
//             <div className="mt-7 space-y-5">
//               {COST_FIELDS.map(([key, label, help]) => (
//                 <div key={key}>
//                   <label htmlFor={key} className="mb-1.5 block text-sm font-bold text-ink">
//                     {label}
//                   </label>
//                   <p className="mb-2 text-xs text-muted-foreground">{help}</p>
//                   <div className="relative">
//                     <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
//                       $
//                     </span>
//                     <input
//                       id={key}
//                       type="number"
//                       min="0"
//                       step="0.01"
//                       value={costs[key]}
//                       onChange={(e) => setCosts((old) => ({ ...old, [key]: e.target.value }))}
//                       className="h-12 w-full rounded-xl border border-input bg-background pl-8 pr-4 text-ink outline-none focus:ring-2 focus:ring-violet"
//                       placeholder="0.00"
//                     />
//                   </div>
//                 </div>
//               ))}
//             </div>
//             <button
//               type="button"
//               onClick={reset}
//               className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-muted-foreground transition hover:text-violet"
//             >
//               <RotateCcw className="h-4 w-4" /> Reset calculator
//             </button>
//           </div>
//           <div className="space-y-5 lg:sticky lg:top-24">
//             <div className="rounded-3xl bg-ink p-7 text-white shadow-lift md:p-9">
//               <span className="text-xs font-bold uppercase tracking-[.18em] text-white/60">
//                 Your estimate
//               </span>
//               <div className="mt-7">
//                 <p className="text-sm text-white/70">Total recruitment cost</p>
//                 <p className="mt-2 break-words text-3xl font-extrabold md:text-4xl">
//                   {money(total)}
//                 </p>
//               </div>
//               <div className="my-7 border-t border-white/15" />
//               <div>
//                 <p className="text-sm text-white/70">Average cost per hire</p>
//                 <p className="mt-2 break-words text-4xl font-extrabold text-teal md:text-5xl">
//                   {count > 0 ? money(perHire) : "—"}
//                 </p>
//                 <p className="mt-3 text-xs text-white/60">
//                   {count > 0
//                     ? `Based on ${count} ${count === 1 ? "hire" : "hires"}`
//                     : "Enter a number of hires greater than zero to calculate."}
//                 </p>
//               </div>
//             </div>
//             <div className="rounded-2xl border border-border bg-surface p-6">
//               <div className="flex items-center gap-2 font-bold text-ink">
//                 <CircleDollarSign className="h-5 w-5 text-violet" /> Calculation
//               </div>
//               <p className="mt-3 text-sm leading-7 text-muted-foreground">
//                 Total recruitment cost = internal + external + advertising + agency + other
//                 expenses.
//               </p>
//               <p className="mt-2 text-sm leading-7 text-muted-foreground">
//                 Cost per hire = total recruitment cost ÷ number of hires.
//               </p>
//             </div>
//             <Btn href="/book-a-demo">
//               Discuss your hiring workflow <ArrowRight className="h-4 w-4" />
//             </Btn>
//           </div>
//         </div>
//       </section>
//       <Cta title="Want to make your recruitment spend go further?" />
//     </PageFrame>
//   );
// }

type PricingModel = "hire" | "candidate";
type InterviewType = "video" | "ai" | "both";

const PRICING = {
  perHire: 3320,
  perCandidate: 4070,
  candidateRate: 18,
  whatsappSetup: 10000,
  whatsappPerApplicant: 5,
  additionalUserMonthly: 1500,
  aiInterview: 200,
  gst: 0.18,
  includedUsers: 3,
  resumeAllowance: 5000,
  assessmentAllowance: 2500,
  videoAllowance: 1500,
  effectiveHiringPercentage: 0.2,
};

const ENTERPRISE_FEATURES = [
  {
    id: "job-portal",
    title: "Job Portal Integration",
    description: "Connect your recruitment workflows with supported job portals.",
    icon: BriefcaseBusiness,
  },
  {
    id: "ats",
    title: "ATS Integration",
    description: "Integrate CandidHR.ai with your existing Applicant Tracking System.",
    icon: Link2,
  },
  {
    id: "deep-search",
    title: "Deep Search – Global Talent Pool",
    description: "Discover relevant candidates from a global talent pool of 2.1 billion profiles using intelligent talent search.",
    icon: Globe2,
  },
  {
    id: "agency",
    title: "Agency Mode",
    description: "Purpose-built for recruitment agencies managing multiple clients and hiring requirements.",
    icon: Building2,
  },
];

const FAQS = [
  {
    q: "What is the difference between per-hire and per-candidate pricing?",
    a: "Per-hire pricing provides predictable pricing based on your planned annual hiring volume. Per-candidate pricing is based on the candidate screening volume you need.",
  },
  {
    q: "What is included in per-hire pricing?",
    a: "Your subscription includes the screening, assessment and automated video interview allowances shown in your hiring plan, along with the included user accounts.",
  },
  {
    q: "What happens if I exceed my screening allowance?",
    a: "Additional screening requirements can be discussed with our team. Additional usage charges may apply depending on your subscription.",
  },
  {
    q: "Can I purchase additional screening credits?",
    a: "Yes. Contact our team to discuss additional screening credits and usage requirements.",
  },
  {
    q: "Can I change my subscription later?",
    a: "Yes. You can discuss changes to your hiring volume, subscription model and additional features with our team.",
  },
  {
    q: "Are taxes included in the displayed prices?",
    a: "The estimate displays GST separately so you can see the subscription amount and applicable tax.",
  },
];

export function CostPerHirePage() {
  const [employees, setEmployees] = useState("500");
  const [hires, setHires] = useState("80");
  const [model, setModel] = useState<PricingModel>("hire");
  const [interviewType, setInterviewType] = useState<InterviewType>("video");
  const [aiInterviews, setAiInterviews] = useState("0");
  const [whatsapp, setWhatsapp] = useState(false);
  const [users, setUsers] = useState(3);
  const [enterprise, setEnterprise] = useState<string[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const employeeCount = Math.max(0, Number(employees) || 0);
  const expectedHires = Math.max(0, Number(hires) || 0);
  const aiInterviewCount = Math.max(0, Number(aiInterviews) || 0);

  const effectiveVolume = Math.max(
    expectedHires,
    Math.ceil(employeeCount * PRICING.effectiveHiringPercentage),
  );

  const resumeAllowance = PRICING.resumeAllowance;
  const assessmentAllowance = PRICING.assessmentAllowance;
  const videoAllowance =
    interviewType === "ai" ? 0 : PRICING.videoAllowance;

  const aiInterviewAllowance =
    interviewType === "ai" || interviewType === "both"
      ? aiInterviewCount
      : 0;

  // The screenshot's default annual prices are ₹3,32,000 and ₹4,07,000
  // at an effective hiring volume of 100.
  const annualBase =
    effectiveVolume *
    (model === "hire" ? PRICING.perHire : PRICING.perCandidate);

  const perHireAnnual = effectiveVolume * PRICING.perHire;
  const perCandidateAnnual = effectiveVolume * PRICING.perCandidate;

  const additionalUserCount = Math.max(
    0,
    users - PRICING.includedUsers,
  );

  const additionalUserCharges =
    additionalUserCount * PRICING.additionalUserMonthly * 12;

  const whatsappCharges = whatsapp
    ? PRICING.whatsappSetup +
      resumeAllowance * PRICING.whatsappPerApplicant
    : 0;

  const aiInterviewCharges =
    aiInterviewAllowance * PRICING.aiInterview;

  const addOnCharges =
    additionalUserCharges + whatsappCharges + aiInterviewCharges;

  const annualRecurring = annualBase + additionalUserCharges;
  const oneTimeCharges =
    (whatsapp ? PRICING.whatsappSetup : 0);

  const firstYearTotal = annualBase + addOnCharges;
  const gstAmount = firstYearTotal * PRICING.gst;
  const payableToday = firstYearTotal + gstAmount;

  const monthlyEquivalent = annualBase / 12;
  const effectiveCostPerHire =
    effectiveVolume > 0 ? firstYearTotal / effectiveVolume : 0;

  const saving = perCandidateAnnual - perHireAnnual;
  const savingPercentage =
    perCandidateAnnual > 0
      ? (saving / perCandidateAnnual) * 100
      : 0;

  const money = (value: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);

  const number = (value: number) =>
    new Intl.NumberFormat("en-IN").format(value);

  const updatePositiveNumber = (
    value: string,
    setter: (value: string) => void,
  ) => {
    if (value === "") {
      setter("");
      return;
    }

    if (/^\d+$/.test(value)) {
      setter(value);
    }
  };

  const toggleEnterprise = (id: string) => {
    setEnterprise((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  };

  const resetCalculator = () => {
    setEmployees("500");
    setHires("80");
    setModel("hire");
    setInterviewType("video");
    setAiInterviews("0");
    setWhatsapp(false);
    setUsers(3);
    setEnterprise([]);
  };

  const downloadEstimate = () => {
    window.print();
  };

  const scrollToEnterprise = () => {
    document
      .getElementById("enterprise-contact")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <PageFrame>
      {/* <PageHero
        eyebrow="Pricing calculator"
        title={
          <>
            Build Your <span className="text-gradient">Hiring Plan</span>
          </>
        }
        lead="Tell us about your hiring needs. We'll help you find the right plan for your business."
      /> */}

<section className="relative overflow-hidden bg-background py-16 md:py-24">
  <div className="pointer-events-none absolute -right-32 top-0 h-80 w-80 rounded-full bg-violet/10 blur-3xl" />
  <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-teal/10 blur-3xl" />
  <div className="aurora pointer-events-none absolute inset-0">
    <div className="blob b1" />
    <div className="blob b2" />
    <div className="blob b3" />
  </div>
    <div className="grid-fade pointer-events-none absolute inset-0" />
  <div className={`${wrap} relative grid items-center gap-12 lg:grid-cols-[1.1fr_.9fr]`}>
    {/* LEFT CONTENT */}
    <div>
      <span className="eyebrow">PRICING CALCULATOR</span>

      <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-ink md:text-5xl lg:text-6xl">
        Build Your Hiring Plan.
        <span className="text-gradient"> Price It Your Way.</span>
      </h1>

      <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground md:text-lg">
        Every business hires differently. Tell us about your workforce and
        recruitment goals, choose the pricing model that suits you, and
        create a hiring plan that grows with your business.
      </p>

      <div className="mt-7 space-y-3">
        {[
          "Estimate your annual hiring volume",
          "Compare Per Hire and Per Candidate pricing",
          "Customise screening, interviews and additional users",
        ].map((item) => (
          <div key={item} className="flex items-center gap-3">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-teal/10 text-teal">
              <Check className="h-3.5 w-3.5" />
            </span>
            <span className="text-sm font-semibold text-ink">{item}</span>
          </div>
        ))}
      </div>

      <div className="mt-9 flex flex-wrap items-center gap-4">
        <a
          href="#calculator"
          className="inline-flex items-center gap-2 rounded-xl bg-violet px-6 py-3.5 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:brightness-110"
        >
          Build My Hiring Plan
          <ArrowRight className="h-4 w-4" />
        </a>

        <span className="text-xs font-medium text-muted-foreground">
          No signup required to calculate your estimate.
        </span>
      </div>
    </div>

    {/* RIGHT VISUAL CARD */}
    <div className="relative">
      <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full bg-violet/10 blur-2xl" />

      <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
        <div className="flex items-center justify-between gap-3">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-violet">
              Your hiring roadmap
            </span>
            <h2 className="mt-2 text-xl font-extrabold text-ink">
              A smarter way to plan.
            </h2>
          </div>

          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-soft text-violet">
            <Calculator className="h-6 w-6" />
          </span>
        </div>

        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Your hiring requirements become a clear, customised recruitment plan.
        </p>

        <div className="mt-7 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-surface p-4">
            <span className="text-xs text-muted-foreground">
              Current workforce
            </span>
            <p className="mt-2 text-2xl font-extrabold text-ink">
              {number(employeeCount)}
            </p>
            <span className="text-[11px] text-muted-foreground">
              Employees
            </span>
          </div>

          <div className="rounded-2xl bg-surface p-4">
            <span className="text-xs text-muted-foreground">
              Planned hiring
            </span>
            <p className="mt-2 text-2xl font-extrabold text-ink">
              {number(expectedHires)}
            </p>
            <span className="text-[11px] text-muted-foreground">
              Hires per year
            </span>
          </div>
        </div>

        <div className="mt-4 rounded-2xl bg-violet-soft p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-violet">
                Effective hiring volume
              </p>
              <p className="mt-2 text-3xl font-extrabold text-ink">
                {number(effectiveVolume)}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Planned hires per year
              </p>
            </div>

            <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-violet shadow-sm">
              <Users className="h-6 w-6" />
            </span>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {[
            ["01", "Understand your hiring needs", "Define your workforce and hiring volume."],
            ["02", "Choose your pricing model", "Compare plans and screening allowances."],
            ["03", "Customise your subscription", "Add the features your team needs."],
          ].map(([step, title, description], index) => (
            <div key={step} className="flex items-start gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-violet-soft text-xs font-extrabold text-violet">
                {step}
              </span>
              <div>
                <p className="text-sm font-bold text-ink">{title}</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-2 border-t border-border pt-5">
          <Check className="h-4 w-4 text-teal" />
          <p className="text-xs font-semibold text-muted-foreground">
            Your estimate updates as you customise your plan.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>


      <section  id="calculator" className="bg-background py-10 md:py-16">
        <div className={`${wrap} max-w-7xl`}>
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-teal/10 px-4 py-2 text-xs font-bold text-ink">
              <Sparkles className="h-4 w-4 text-teal" />
              Pay for what you need. Scale as you grow.
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs font-semibold text-muted-foreground">
              {[
                "1 · Hiring needs",
                "2 · Pricing model",
                "3 · Customise",
                "4 · Enterprise",
                "5 · What's included",
              ].map((step) => (
                <span
                  key={step}
                  className="rounded-full border border-border bg-card px-3 py-2"
                >
                  {step}
                </span>
              ))}
            </div>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_350px]">
            <div className="min-w-0 space-y-6">

              {/* STEP 1 — HIRING NEEDS */}
              <section className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
                <p className="text-xs font-extrabold uppercase tracking-widest text-violet">
                  Step 1
                </p>

                <h2 className="mt-2 text-2xl font-extrabold text-ink">
                  Tell us about your hiring needs
                </h2>

                <p className="mt-2 text-sm text-muted-foreground">
                  Fill in at least one. We'll work out your annual hiring volume.
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="employees"
                      className="mb-2 block text-sm font-bold text-ink"
                    >
                      Number of employees
                    </label>

                    <input
                      id="employees"
                      type="number"
                      min="0"
                      step="1"
                      value={employees}
                      onChange={(e) =>
                        updatePositiveNumber(e.target.value, setEmployees)
                      }
                      className="h-12 w-full rounded-xl border border-input bg-background px-4 text-ink outline-none transition focus:ring-2 focus:ring-violet"
                    />

                    <p className="mt-2 text-xs text-muted-foreground">
                      Your current workforce size.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="hires"
                      className="mb-2 block text-sm font-bold text-ink"
                    >
                      Expected hires per year
                    </label>

                    <input
                      id="hires"
                      type="number"
                      min="0"
                      step="1"
                      value={hires}
                      onChange={(e) =>
                        updatePositiveNumber(e.target.value, setHires)
                      }
                      className="h-12 w-full rounded-xl border border-input bg-background px-4 text-ink outline-none transition focus:ring-2 focus:ring-violet"
                    />

                    <p className="mt-2 text-xs text-muted-foreground">
                      How many people do you plan to hire next year?
                    </p>
                  </div>
                </div>

                <div className="mt-7 grid gap-4 rounded-2xl bg-violet-soft p-5 md:grid-cols-[180px_1fr] md:items-center">
                  <div>
                    <p className="text-xs font-bold text-violet">
                      Effective annual hiring volume
                    </p>
                    <p className="mt-1 text-3xl font-extrabold text-ink">
                      {number(effectiveVolume)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      hires / year
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-bold text-ink">
                      Greater of your 80 expected hires and 100 (20% of 500 employees).
                    </p>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      We've used {number(effectiveVolume)} rather than{" "}
                      {number(expectedHires)} because 20% of your workforce is
                      higher. Your estimated hiring plan is based on the
                      greater of your expected annual hires or 20% of your
                      current workforce.
                    </p>
                  </div>
                </div>
              </section>

              {/* STEP 2 — PRICING MODEL */}
              <section className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
                <p className="text-xs font-extrabold uppercase tracking-widest text-violet">
                  Step 2
                </p>

                <h2 className="mt-2 text-2xl font-extrabold text-ink">
                  Choose your pricing model
                </h2>

                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setModel("hire")}
                    aria-pressed={model === "hire"}
                    className={`rounded-2xl border-2 p-5 text-left transition ${
                      model === "hire"
                        ? "border-violet bg-violet-soft/60 shadow-soft"
                        : "border-border hover:border-violet/40"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-ink">
                        Per Hire Pricing
                      </span>
                      <span
                        className={`grid h-5 w-5 place-items-center rounded-full border ${
                          model === "hire"
                            ? "border-violet bg-violet"
                            : "border-border"
                        }`}
                      >
                        {model === "hire" && (
                          <Check className="h-3 w-3 text-white" />
                        )}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-muted-foreground">
                      Predictable pricing for your hiring needs.
                    </p>

                    <p className="mt-5 text-2xl font-extrabold text-ink">
                      {money(PRICING.perHire)}
                      <span className="ml-1 text-sm font-medium text-muted-foreground">
                        per planned hire / year
                      </span>
                    </p>

                    <p className="mt-2 text-xs text-muted-foreground">
                      Predictable costs with screening included. Not
                      charged on a candidate basis.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setModel("candidate")}
                    aria-pressed={model === "candidate"}
                    className={`rounded-2xl border-2 p-5 text-left transition ${
                      model === "candidate"
                        ? "border-violet bg-violet-soft/60 shadow-soft"
                        : "border-border hover:border-violet/40"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-ink">
                        Per Candidate Screening
                      </span>
                      <span
                        className={`grid h-5 w-5 place-items-center rounded-full border ${
                          model === "candidate"
                            ? "border-violet bg-violet"
                            : "border-border"
                        }`}
                      >
                        {model === "candidate" && (
                          <Check className="h-3 w-3 text-white" />
                        )}
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-muted-foreground">
                      Pay for the screening volume you need.
                    </p>

                    <p className="mt-5 text-2xl font-extrabold text-ink">
                      from {money(PRICING.candidateRate)}
                      <span className="ml-1 text-sm font-medium text-muted-foreground">
                        per candidate
                      </span>
                    </p>

                    <p className="mt-2 text-xs text-muted-foreground">
                      Get screening as per your requirements.
                    </p>
                  </button>
                </div>

                <div className="mt-7">
                  <h3 className="font-extrabold text-ink">
                    Your included screening allowance
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    For {number(effectiveVolume)} planned hires, per
                    subscription year.
                  </p>

                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {[
                      ["AI resume screening", resumeAllowance, "50 per hire"],
                      ["Candidate assessments", assessmentAllowance, "25 per hire"],
                      ["Automated video interviews", videoAllowance, "15 per hire"],
                    ].map(([label, value, note]) => (
                      <div
                        key={String(label)}
                        className="rounded-xl bg-surface p-3"
                      >
                        <p className="text-xs text-muted-foreground">
                          {label}
                        </p>
                        <p className="mt-2 text-xl font-extrabold text-ink">
                          {number(Number(value))}
                        </p>
                        <p className="mt-1 text-[11px] text-muted-foreground">
                          {note}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="mt-3 text-xs leading-5 text-muted-foreground">
                    These are the maximum included allowances shown in the
                    pricing reference. They are not unlimited and do not
                    guarantee a successful hire.
                  </p>
                </div>

                <div className="mt-7">
                  <h3 className="font-extrabold text-ink">
                    Interview type
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Included interviews are Automated Video Interviews.
                    AI interviews are charged separately.
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {([
                      ["video", "Automated Video"],
                      ["ai", "AI Interviews"],
                      ["both", "Both"],
                    ] as [InterviewType, string][]).map(([value, label]) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setInterviewType(value)}
                        className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
                          interviewType === value
                            ? "border-violet bg-violet text-white"
                            : "border-border bg-background text-ink hover:border-violet"
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {(interviewType === "ai" ||
                    interviewType === "both") && (
                    <div className="mt-5 rounded-xl border border-border p-4">
                      <label
                        htmlFor="ai-interviews"
                        className="block text-sm font-bold text-ink"
                      >
                        Number of AI interviews
                      </label>

                      <input
                        id="ai-interviews"
                        type="number"
                        min="0"
                        step="1"
                        value={aiInterviews}
                        onChange={(e) =>
                          updatePositiveNumber(
                            e.target.value,
                            setAiInterviews,
                          )
                        }
                        className="mt-2 h-11 w-full rounded-xl border border-input bg-background px-4 text-ink outline-none focus:ring-2 focus:ring-violet sm:max-w-xs"
                      />

                      <div className="mt-3 flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          AI interview upgrade: {number(aiInterviewCount)} ×{" "}
                          {money(PRICING.aiInterview)}
                        </span>
                        <strong className="text-ink">
                          {money(aiInterviewCharges)} / year
                        </strong>
                      </div>
                    </div>
                  )}
                </div>
              </section>

              {/* COMPARE MODELS */}
              <section className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
                <h2 className="text-xl font-extrabold text-ink">
                  Compare both models
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Same screening coverage, pricing based on your hiring plan.
                  Upgrade as your needs grow.
                </p>

                <div className="mt-5 rounded-xl bg-teal/10 p-4">
                  <p className="text-sm font-bold text-ink">
                    <span className="mr-2 text-teal">₹</span>
                    Based on your screening requirements, Per Hire Pricing
                    could save you {money(saving)} annually.
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    That's {savingPercentage.toFixed(2)}% less for the same
                    screening coverage.
                  </p>
                </div>

                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[500px] text-sm">
                    <thead>
                      <tr className="border-b border-border text-xs text-muted-foreground">
                        <th className="py-3 text-left font-semibold"> </th>
                        <th className="py-3 text-right font-bold text-ink">
                          Per Hire
                        </th>
                        <th className="py-3 text-right font-bold text-ink">
                          Per Candidate
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Annual base subscription", perHireAnnual, perCandidateAnnual],
                        ["Monthly equivalent", perHireAnnual / 12, perCandidateAnnual / 12],
                        ["Resume screening", resumeAllowance, resumeAllowance],
                        ["Assessments", assessmentAllowance, assessmentAllowance],
                        ["Automated video interviews", videoAllowance, videoAllowance],
                        ["AI interviews", aiInterviewAllowance, aiInterviewAllowance],
                        ["Add-on charges (WhatsApp)", whatsappCharges, whatsappCharges],
                        ["Additional user charges", additionalUserCharges, additionalUserCharges],
                        ["Total estimated (first year)", perHireAnnual + addOnCharges, perCandidateAnnual + addOnCharges],
                        ["Effective cost per planned hire", (perHireAnnual + addOnCharges) / Math.max(effectiveVolume, 1), (perCandidateAnnual + addOnCharges) / Math.max(effectiveVolume, 1)],
                      ].map(([label, hireValue, candidateValue], index) => (
                        <tr
                          key={String(label)}
                          className={`border-b border-border/70 ${
                            index === 8 ? "bg-violet-soft font-extrabold" : ""
                          }`}
                        >
                          <td className="py-3 pr-3 text-ink">
                            {label}
                          </td>
                          <td className="py-3 text-right font-semibold text-ink">
                            {index === 2 || index === 3 || index === 4 || index === 5
                              ? number(Number(hireValue))
                              : money(Number(hireValue))}
                          </td>
                          <td className="py-3 text-right font-semibold text-ink">
                            {index === 2 || index === 3 || index === 4 || index === 5
                              ? number(Number(candidateValue))
                              : money(Number(candidateValue))}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* STEP 3 — CUSTOMISE */}
              <section className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
                <p className="text-xs font-extrabold uppercase tracking-widest text-violet">
                  Step 3 · Optional
                </p>

                <h2 className="mt-2 text-2xl font-extrabold text-ink">
                  Customise your subscription
                </h2>

                <div className="mt-6 flex flex-col gap-4">
                  <div className="flex flex-col gap-4 rounded-2xl border border-border p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal/10 text-teal">
                        <MessageCircle className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-extrabold text-ink">
                          WhatsApp Communication
                        </h3>
                        <p className="mt-1 max-w-xl text-xs leading-5 text-muted-foreground">
                          Automate candidate communication, interview
                          invitations, reminders and recruitment updates
                          through WhatsApp.
                        </p>
                        <p className="mt-2 text-xs font-semibold text-ink">
                          {money(PRICING.whatsappSetup)} one-time setup ·{" "}
                          {money(PRICING.whatsappPerApplicant)} per applicant
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={whatsapp}
                      aria-label="Enable WhatsApp Communication"
                      onClick={() => setWhatsapp(!whatsapp)}
                      className={`relative h-7 w-12 shrink-0 rounded-full transition ${
                        whatsapp ? "bg-violet" : "bg-border"
                      }`}
                    >
                      <span
                        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition ${
                          whatsapp ? "left-6" : "left-1"
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex flex-col gap-4 rounded-2xl border border-border p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-soft text-violet">
                        <Users className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-extrabold text-ink">
                          Login users
                        </h3>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {PRICING.includedUsers} user accounts included
                          with your subscription.
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          No additional users. Extra users are{" "}
                          {money(PRICING.additionalUserMonthly)} per user
                          per month.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label="Remove user"
                        disabled={users <= 1}
                        onClick={() => setUsers((value) => Math.max(1, value - 1))}
                        className="grid h-9 w-9 place-items-center rounded-lg border border-border text-ink transition hover:border-violet disabled:opacity-40"
                      >
                        <Minus className="h-4 w-4" />
                      </button>

                      <div className="min-w-12 text-center">
                        <p className="text-lg font-extrabold text-ink">
                          {users}
                        </p>
                        <p className="text-[10px] text-muted-foreground">
                          total users
                        </p>
                      </div>

                      <button
                        type="button"
                        aria-label="Add user"
                        onClick={() => setUsers((value) => value + 1)}
                        className="grid h-9 w-9 place-items-center rounded-lg border border-border text-ink transition hover:border-violet"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* STEP 4 — ENTERPRISE */}
              <section
                id="enterprise-contact"
                className="rounded-3xl bg-ink p-6 text-white shadow-lift md:p-8"
              >
                <p className="text-xs font-extrabold uppercase tracking-widest text-teal">
                  Step 4 · Enterprise
                </p>

                <h2 className="mt-2 text-2xl font-extrabold">
                  Unlock More with CandidHR.ai Enterprise
                </h2>

                <p className="mt-2 text-sm leading-6 text-white/70">
                  Enterprise features are available through customized
                  pricing based on your organization's requirements.
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {ENTERPRISE_FEATURES.map((feature) => {
                    const Icon = feature.icon;
                    const selected = enterprise.includes(feature.id);

                    return (
                      <div
                        key={feature.id}
                        className={`rounded-2xl border p-5 transition ${
                          selected
                            ? "border-teal bg-white/10"
                            : "border-white/10 bg-white/5"
                        }`}
                      >
                        <Icon className="h-5 w-5 text-teal" />
                        <h3 className="mt-3 font-extrabold">
                          {feature.title}
                        </h3>
                        <p className="mt-2 min-h-12 text-xs leading-5 text-white/65">
                          {feature.description}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                          <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold">
                            <input
                              type="checkbox"
                              checked={selected}
                              onChange={() => toggleEnterprise(feature.id)}
                              className="h-4 w-4 accent-teal"
                            />
                            I'm interested
                          </label>

                          <button
                            type="button"
                            onClick={scrollToEnterprise}
                            className="text-xs font-bold text-teal hover:underline"
                          >
                            Contact Enterprise Sales →
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <p className="mt-5 text-xs leading-5 text-white/65">
                  Tick the features you're interested in and we'll send them
                  to Sales with your plan. You can still buy the standard
                  plan today — no need to wait for a sales call.
                </p>

                {enterprise.length > 0 && (
                  <div className="mt-4 rounded-xl bg-white/10 p-4">
                    <p className="text-sm font-bold">
                      Selected enterprise features:
                    </p>
                    <p className="mt-2 text-xs text-white/70">
                      {ENTERPRISE_FEATURES
                        .filter((feature) =>
                          enterprise.includes(feature.id),
                        )
                        .map((feature) => feature.title)
                        .join(", ")}
                    </p>
                    <a
                      href={`mailto:sales@candidhr.ai?subject=${encodeURIComponent(
                        "Enterprise pricing enquiry",
                      )}&body=${encodeURIComponent(
                        `Please contact me about: ${ENTERPRISE_FEATURES
                          .filter((feature) =>
                            enterprise.includes(feature.id),
                          )
                          .map((feature) => feature.title)
                          .join(", ")}. Hiring volume: ${effectiveVolume}.`,
                      )}`}
                      className="mt-3 inline-flex items-center gap-2 rounded-full bg-teal px-4 py-2 text-xs font-bold text-ink"
                    >
                      Contact Enterprise Sales <ArrowRight className="h-3 w-3" />
                    </a>
                  </div>
                )}
              </section>

              {/* STEP 5 — INCLUSIONS */}
              <section className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
                <h2 className="text-xl font-extrabold text-ink">
                  What's Included in Your Subscription
                </h2>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    "Three login users included",
                    "Access to the screening and interview capabilities you buy",
                    "Candidate screening workflows",
                    "Screening results and candidate reports",
                    "Usage allowances specific to your subscription",
                    "Additional users at ₹1,500 per user per month",
                  ].map((item) => (
                    <div key={item} className="flex gap-2 text-sm text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                      {item}
                    </div>
                  ))}
                </div>

                <h3 className="mt-8 font-extrabold text-ink">
                  Data retention
                </h3>

                <div className="mt-3 overflow-hidden rounded-xl border border-border">
                  <div className="grid grid-cols-2 bg-surface px-4 py-3 text-xs font-bold text-ink">
                    <span>Data type</span>
                    <span>Retention period</span>
                  </div>
                  {[
                    ["Proctoring video recordings", "3 months"],
                    ["Candidate interview recordings", "8 months"],
                  ].map(([type, period]) => (
                    <div
                      key={type}
                      className="grid grid-cols-2 border-t border-border px-4 py-3 text-xs text-muted-foreground"
                    >
                      <span>{type}</span>
                      <span>{period}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                  Recordings are kept as per our data retention policy.
                  Candidate profiles, transcripts, reports and assessment
                  results follow their own retention rules and policies.
                </p>

                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-violet underline">
                  <a href="/terms-and-conditions">Terms and Conditions</a>
                  <a href="/privacy-policy">Privacy Policy</a>
                  <a href="/data-retention-policy">Data Retention Policy</a>
                  <a href="/subscription-cancellation-policy">
                    Subscription and Cancellation Policy
                  </a>
                  <a href="/refund-policy">Refund Policy</a>
                </div>
              </section>

              {/* FAQ */}
              <section className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
                <h2 className="text-xl font-extrabold text-ink">
                  Frequently asked questions
                </h2>

                <div className="mt-5 divide-y divide-border">
                  {FAQS.map((faq, index) => (
                    <div key={faq.q}>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenFaq(openFaq === index ? null : index)
                        }
                        aria-expanded={openFaq === index}
                        className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-bold text-ink"
                      >
                        {faq.q}
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition ${
                            openFaq === index ? "rotate-180 text-violet" : ""
                          }`}
                        />
                      </button>

                      {openFaq === index && (
                        <p className="pb-4 pr-8 text-sm leading-6 text-muted-foreground">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={resetCalculator}
                  className="inline-flex items-center gap-2 text-sm font-bold text-muted-foreground transition hover:text-violet"
                >
                  <RotateCcw className="h-4 w-4" />
                  Reset calculator
                </button>

                <p className="text-xs text-muted-foreground">
                  All estimates update automatically.
                </p>
              </div>
            </div>

            {/* LIVE PLAN SUMMARY */}
            <aside className="lg:sticky lg:top-24">
              <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-extrabold text-ink">Your plan</h2>
                  <span className="rounded-full bg-violet-soft px-3 py-1 text-[10px] font-bold text-violet">
                    {model === "hire" ? "Per Hire" : "Per Candidate"}
                  </span>
                </div>

                <div className="mt-5">
                  <p className="text-3xl font-extrabold text-ink">
                    {money(annualBase)}
                    <span className="ml-1 text-xs font-medium text-muted-foreground">
                      / year
                    </span>
                  </p>

                  <p className="mt-2 text-xs text-muted-foreground">
                    {money(monthlyEquivalent)} / month · billed annually
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Excludes GST · {number(effectiveVolume)} planned hires
                  </p>
                </div>

                <div className="my-5 border-t border-border" />

                <div className="space-y-3 text-xs">
                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground">
                      Effective hiring volume
                    </span>
                    <strong className="text-ink">
                      {number(effectiveVolume)} hires
                    </strong>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground">
                      Per Hire subscription
                    </span>
                    <strong className="text-ink">
                      {money(annualBase)}
                    </strong>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground">
                      Resume screening
                    </span>
                    <strong className="text-ink">
                      {number(resumeAllowance)} included
                    </strong>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground">
                      Assessments
                    </span>
                    <strong className="text-ink">
                      {number(assessmentAllowance)} included
                    </strong>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground">
                      Automated video interviews
                    </span>
                    <strong className="text-ink">
                      {number(videoAllowance)} included
                    </strong>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground">
                      AI interviews
                    </span>
                    <strong className="text-ink">
                      {money(aiInterviewCharges)}
                    </strong>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground">
                      Login users
                    </span>
                    <strong className="text-ink">
                      {users} {additionalUserCount > 0 ? `(+${additionalUserCount})` : "included"}
                    </strong>
                  </div>
                </div>

                <div className="my-5 border-t border-border" />

                <div className="space-y-3 text-xs">
                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground">
                      Discounts
                    </span>
                    <strong className="text-ink">₹0</strong>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground">
                      Annual recurring
                    </span>
                    <strong className="text-ink">
                      {money(annualRecurring)}
                    </strong>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground">
                      One-time charges
                    </span>
                    <strong className="text-ink">
                      {money(oneTimeCharges)}
                    </strong>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="font-bold text-ink">
                      First-year total
                    </span>
                    <strong className="text-ink">
                      {money(firstYearTotal)}
                    </strong>
                  </div>

                  <div className="flex justify-between gap-3">
                    <span className="text-muted-foreground">
                      GST @ 18%
                    </span>
                    <strong className="text-ink">
                      {money(gstAmount)}
                    </strong>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-ink p-4 text-white">
                  <p className="text-xs font-bold text-white/75">
                    Amount payable today
                  </p>
                  <p className="mt-1 text-2xl font-extrabold">
                    {money(payableToday)}
                  </p>
                </div>

                <div className="mt-4 rounded-xl bg-teal/10 p-4">
                  <p className="text-xs font-bold text-ink">
                    Your cost per planned hire
                  </p>
                  <p className="mt-1 text-xl font-extrabold text-ink">
                    {money(effectiveCostPerHire)}
                  </p>
                </div>

                <a
                  href="/book-a-demo"
                  className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:brightness-110"
                >
                  Proceed to Purchase <ArrowRight className="h-4 w-4" />
                </a>

                <button
                  type="button"
                  onClick={downloadEstimate}
                  className="mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-bold text-ink transition hover:border-violet hover:text-violet"
                >
                  <Download className="h-4 w-4" />
                  Download Estimate (PDF)
                </button>

                <a
                  href="/book-a-demo"
                  className="mt-4 block text-center text-xs font-bold text-violet underline"
                >
                  Talk to Our Team
                </a>

                <p className="mt-5 text-center text-[10px] leading-5 text-muted-foreground">
                  No signup needed to view your plan. Prices exclude GST
                  unless shown. Estimates are valid for 30 days.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <Cta title="Ready to make your hiring process smarter?" />

      <style>{`
        @media print {
          header, footer, nav,
          button, .no-print {
            display: none !important;
          }
          body {
            background: white !important;
          }
          aside {
            position: static !important;
          }
          section {
            break-inside: avoid;
          }
        }
      `}</style>
    </PageFrame>
  );
}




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
