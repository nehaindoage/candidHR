
import React from "react";
import { Link } from "@tanstack/react-router";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import {
  Code2,
  Database,
  BrainCircuit,
  ShieldCheck,
  Cloud,
  Smartphone,
  Search,
  ClipboardCheck,
  Video,
  Users,
  Gauge,
  Workflow,
  ArrowRight,
  CheckCircle2,
  Layers3,
  Cpu,
  Terminal,
} from "lucide-react";

const hiringAreas = [
  {
    icon: Code2,
    title: "Software Engineering",
    description:
      "Find developers across frontend, backend, full-stack and application engineering roles.",
  },
  {
    icon: Database,
    title: "Data & Analytics",
    description:
      "Identify data analysts, data engineers, scientists and professionals who turn data into insights.",
  },
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    description:
      "Evaluate candidates across AI, machine learning, automation and emerging technology roles.",
  },
  {
    icon: Cloud,
    title: "Cloud & Infrastructure",
    description:
      "Source cloud architects, infrastructure specialists and platform engineering talent.",
  },
  {
    icon: ShieldCheck,
    title: "Cybersecurity",
    description:
      "Connect with security analysts, engineers and specialists who protect digital environments.",
  },
  {
    icon: Terminal,
    title: "DevOps & QA",
    description:
      "Find DevOps engineers, automation testers and quality professionals for reliable delivery.",
  },
  {
    icon: Smartphone,
    title: "Product & UX",
    description:
      "Discover product managers, UI/UX designers and digital product specialists.",
  },
  {
    icon: Cpu,
    title: "IT Support & Operations",
    description:
      "Hire IT administrators, technical support professionals and systems specialists.",
  },
];

const workflow = [
  {
    icon: Search,
    number: "01",
    title: "Find relevant tech talent",
    description:
      "Source and identify candidates against role requirements, experience, technical skills and job-specific criteria.",
  },
  {
    icon: ClipboardCheck,
    number: "02",
    title: "Evaluate consistently",
    description:
      "Screen resumes and assess skills using structured criteria to create a more consistent candidate shortlist.",
  },
  {
    icon: Video,
    number: "03",
    title: "Move faster to interviews",
    description:
      "Use automated video interviews to help prepare a qualified shortlist for your hiring team.",
  },
];

const challenges = [
  {
    icon: Layers3,
    title: "Specialized skill requirements",
    description:
      "Technology roles require different combinations of tools, programming languages, platforms and practical experience.",
  },
  {
    icon: Gauge,
    title: "High-volume applications",
    description:
      "Large applicant pools make it difficult for hiring teams to review every profile with the same level of attention.",
  },
  {
    icon: Users,
    title: "Consistent candidate evaluation",
    description:
      "Structured screening helps teams compare candidates against role-specific requirements more consistently.",
  },
];

const benefits = [
  "Bring sourcing, screening and assessments into one connected workflow.",
  "Evaluate candidates against consistent, role-specific criteria.",
  "Reduce repetitive manual screening effort.",
  "Help hiring teams focus on qualified candidates.",
];

export default function TechnologyIndustryPage() {
  return (
    //  <div className="min-h-screen bg-background">
    //     <Nav />
    //   <Footer />
    // </div>
    <div className="min-h-screen bg-background">
        <Nav />
    <main className="overflow-hidden bg-background text-ink">

      {/* HERO */}
      {/* <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#f3f0ff] via-[#f5f7ff] to-[#e9fbfa]">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-40">
          <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-violet-200/40 blur-3xl" />
          <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-cyan-200/40 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
          <div className="max-w-3xl">
            <span className="eyebrow">INDUSTRIES / TECHNOLOGY & IT</span>

            <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-[#17183f] md:text-5xl lg:text-6xl">
              Hire technology talent
              <span className="text-gradient block">
                with greater clarity and confidence.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg md:leading-8">
              From software engineers and data specialists to cloud and
              cybersecurity professionals, CandidHR.ai helps technology teams
              streamline sourcing, screening and candidate evaluation in one
              connected hiring workflow.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#technology-workflow"
                className="group inline-flex items-center gap-2 rounded-full bg-[#6555e8] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5142d2]"
              >
                Explore the workflow
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>
      </section> */}

<section className="relative isolate overflow-hidden bg-gradient-to-br from-[#f3f0ff] via-[#f5f7ff] to-[#e9fbfa]">
  {/* GRID BACKGROUND */}
  <div
    className="pointer-events-none absolute inset-0 -z-10 opacity-[0.35]"
    style={{
      backgroundImage:
        "linear-gradient(to right, rgba(101,85,232,0.13) 1px, transparent 1px), linear-gradient(to bottom, rgba(101,85,232,0.13) 1px, transparent 1px)",
      backgroundSize: "42px 42px",
      maskImage: "linear-gradient(to right, black, transparent 95%)",
    }}
  />

  {/* BACKGROUND GLOW */}
  <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
    <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-violet-300/40 blur-3xl" />
    <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-cyan-200/50 blur-3xl" />
    <div className="absolute right-[25%] top-[25%] h-64 w-64 rounded-full bg-purple-200/30 blur-3xl" />
  </div>

  <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24 lg:gap-16">
    {/* LEFT CONTENT */}
    <div className="relative z-10">
      <span className="eyebrow inline-flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-teal" />
        INDUSTRIES / TECHNOLOGY & IT
      </span>

      <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-ink md:text-5xl lg:text-[60px]">
        Hire technology talent
        <span className="text-gradient block">
          with greater clarity and confidence.
        </span>
      </h1>

      <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground md:text-lg">
        From software engineers and data specialists to cloud and
        cybersecurity professionals, CandidHR.ai helps technology teams
        streamline sourcing, screening and candidate evaluation in one
        connected hiring workflow.
      </p>

      <div className="mt-9 flex flex-wrap gap-4">
        <a
          href="#technology-workflow"
          className="group inline-flex items-center gap-2 rounded-full bg-violet px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          Explore the workflow
          <ArrowRight
            size={17}
            className="transition-transform group-hover:translate-x-1"
          />
        </a>
      </div>

      {/* SMALL TRUST POINTS */}
      <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold text-ink/65">
        <span className="flex items-center gap-2">
          <CheckCircle2 size={15} className="text-violet" />
          Smarter screening
        </span>
        <span className="flex items-center gap-2">
          <CheckCircle2 size={15} className="text-violet" />
          Structured evaluation
        </span>
      </div>
    </div>

    {/* RIGHT VISUAL */}
    <div className="relative mx-auto w-full max-w-[540px]">
      {/* IMAGE FRAME */}
      <div className="relative mx-auto aspect-[5/4] w-full">
        {/* Decorative circles */}
        <div className="absolute left-1/2 top-1/2 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-300/40" />
        <div className="absolute left-1/2 top-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-violet-300/50" />

        {/* Main image */}
        <div className="absolute inset-[9%] overflow-hidden rounded-[32px] border border-white/80 bg-white/60 shadow-2xl shadow-violet-900/10 backdrop-blur-sm">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1100&q=85"
            alt="Technology professionals collaborating in a modern workspace"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#17183f]/45 via-transparent to-transparent" />

          <div className="absolute bottom-5 left-5 right-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-teal" />
              Technology talent intelligence
            </div>
          </div>
        </div>

        {/* FLOATING CARD 1 */}
        <div className="absolute -left-2 top-[13%] z-20 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 p-3.5 shadow-xl shadow-violet-900/10 backdrop-blur-md sm:-left-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet/10 text-violet">
            <Code2 size={21} />
          </div>
          <div>
            <p className="text-xs font-bold text-ink">Technical Skills</p>
            <p className="mt-1 text-[10px] text-muted-foreground">
              Role-based matching
            </p>
          </div>
        </div>

        {/* FLOATING CARD 2 */}
        <div className="absolute -right-1 top-[42%] z-20 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 p-3.5 shadow-xl shadow-violet-900/10 backdrop-blur-md sm:-right-8">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal/15 text-ink">
            <BrainCircuit size={21} />
          </div>
          <div>
            <p className="text-xs font-bold text-ink">AI Screening</p>
            <p className="mt-1 text-[10px] text-muted-foreground">
              Intelligent evaluation
            </p>
          </div>
        </div>

        {/* FLOATING CARD 3 */}
        <div className="absolute -bottom-1 left-[12%] z-20 flex items-center gap-3 rounded-2xl border border-white/80 bg-white/95 p-3.5 shadow-xl shadow-violet-900/10 backdrop-blur-md sm:bottom-[2%]">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Users size={21} />
          </div>
          <div>
            <p className="text-xs font-bold text-ink">Better Shortlists</p>
            <p className="mt-1 text-[10px] text-muted-foreground">
              Focus on the right talent
            </p>
          </div>
        </div>

        {/* DECORATIVE ICON */}
        <div className="absolute right-[12%] top-[4%] z-20 grid h-12 w-12 place-items-center rounded-2xl border border-white/80 bg-white/90 text-violet shadow-lg">
          <Database size={22} />
        </div>
      </div>
    </div>
  </div>
</section>


      {/* TECHNOLOGY ROLES */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <span className="eyebrow">EXPLORE TECHNOLOGY ROLES</span>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              Find the right talent
              <span className="text-gradient"> across technology.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground md:text-base">
              Every technology role demands a different skill set. Build a
              focused candidate pipeline across the teams and specializations
              your organization needs.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hiringAreas.map((area) => {
              const Icon = area.icon;

              return (
                <div
                  key={area.title}
                  className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-950/5"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-[#6555e8]">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-5 text-base font-bold text-ink">
                    {area.title}
                  </h3>

                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-muted-foreground">
                    {area.description}
                  </p>

                  <a
                    href="#technology-workflow"
                    className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#6555e8] transition-all hover:gap-3"
                  >
                    Explore workflow
                    <ArrowRight size={14} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HIRING CHALLENGES */}
      <section className="bg-[#f7f8fc] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="eyebrow">UNDERSTANDING TECH HIRING</span>

              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                Technology hiring comes with
                <span className="text-gradient"> unique challenges.</span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-muted-foreground md:text-base">
                Technical hiring often involves specialized requirements,
                evolving skill sets and large candidate pipelines. A structured
                process helps teams evaluate talent without losing sight of
                what matters for each role.
              </p>
            </div>

            <div className="grid gap-4">
              {challenges.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex gap-5 rounded-2xl border border-border/70 bg-white p-6"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-[#6555e8]">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h3 className="text-base font-bold">{item.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CONNECTED WORKFLOW */}
      <section
        id="technology-workflow"
        className="scroll-mt-24 py-16 md:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <span className="eyebrow">ONE CONNECTED WORKFLOW</span>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              From candidate discovery
              <span className="text-gradient"> to interview.</span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base">
              Whether you're hiring a software engineer or building an entire
              technology team, use a connected process across the candidate
              journey.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {workflow.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-[#6555e8]">
                      <Icon size={21} />
                    </div>

                    <span className="text-sm font-semibold tracking-widest text-violet-300">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold">{item.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-[#f7f8fc] py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
          <div>
            <span className="eyebrow">WHY CANDIDHR.AI</span>

            <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-4xl">
              A smarter way to manage
              <span className="text-gradient"> technology recruitment.</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-muted-foreground md:text-base">
              Bring key early-stage hiring activities together so your team can
              spend less time on repetitive screening and more time evaluating
              the candidates who matter.
            </p>

            <div className="mt-8 space-y-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="mt-0.5 shrink-0 text-[#6555e8]"
                  />
                  <p className="text-sm leading-6 text-muted-foreground">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-violet-100 bg-gradient-to-br from-[#eeecff] via-[#f4f6ff] to-[#e8fafa] p-7 md:p-10">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[28px] border-white/40" />

            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#6555e8] shadow-sm">
                <Workflow size={27} />
              </div>

              <h3 className="mt-7 max-w-sm text-2xl font-bold leading-tight text-[#17183f] md:text-3xl">
                One connected hiring workflow for your technology team.
              </h3>

              <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
                Bring sourcing, screening, assessments and interviews together
                in a more organized candidate journey.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {[
                  "Sourcing",
                  "Screening",
                  "Assessments",
                  "Interviews",
                ].map((label, index) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 rounded-xl border border-white/80 bg-white/80 px-4 py-3"
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-50 text-xs font-bold text-[#6555e8]">
                      {index + 1}
                    </span>
                    <span className="text-xs font-semibold text-[#25254e]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#191947] px-6 py-14 text-center md:px-16 md:py-20">
          <div className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full border-[30px] border-white/[0.04]" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-64 w-64 rounded-full border-[30px] border-white/[0.04]" />

          <div className="relative mx-auto max-w-3xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-300">
              CANDIDHR.AI
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl lg:text-5xl">
              Make your next technology hire a smarter one.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/65">
              See how CandidHR.ai can help your technology team spend less time
              screening and more time meeting the right candidates.
            </p>

            <div className="mt-9">
              <Link
                to="/request-demo"
                className="group inline-flex items-center gap-2 rounded-full bg-[#6957ed] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7968fa]"
              >
                Book a demo
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
      <Footer />
    </div>
  );
}
