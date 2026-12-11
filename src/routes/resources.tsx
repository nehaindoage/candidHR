import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Calculator,
  FileText,
  Lightbulb,
  Search,
  Sparkles,
  Users,
  Video,
  X,
} from "lucide-react";

import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Btn } from "@/components/landing/Landing";

export const Route = createFileRoute("/resources")({
  component: ResourcesPage,
});

const categories = [
  "All resources",
  "Guides",
  "Product",
  "Hiring insights",
  "Customer stories",
  "Tools",
] as const;

type Category = (typeof categories)[number];

const resources = [
  {
    category: "Guides",
    type: "Hiring guide",
    title: "A smarter approach to modern recruitment",
    description:
      "Explore how sourcing, screening, assessments and interviews can work together in one connected hiring process.",
    icon: BookOpen,
    color: "bg-violet-soft text-violet",
    href: "/how-it-works",
    linkText: "Explore the guide",
  },
  {
    category: "Product",
    type: "Platform overview",
    title: "Get to know the CandidHR platform",
    description:
      "Discover the tools that help hiring teams move from a job description to an evidence-backed shortlist.",
    icon: Sparkles,
    color: "bg-teal-soft text-teal",
    href: "/platform",
    linkText: "Explore the platform",
  },
  {
    category: "Customer stories",
    type: "Customer stories",
    title: "See how hiring teams achieve better results",
    description:
      "Read how growing organizations are using smarter recruitment workflows to improve their hiring process.",
    icon: Users,
    color: "bg-violet-soft text-violet",
    href: "/customer-stories",
    linkText: "Read customer stories",
  },
  {
    category: "Tools",
    type: "Interactive tool",
    title: "Understand your cost per hire",
    description: "Explore recruitment costs with the CandidHR cost per hire calculator.",
    icon: Calculator,
    color: "bg-teal-soft text-teal",
    href: "/cost-per-hire-calculator",
    linkText: "Open calculator",
  },
  {
    category: "Hiring insights",
    type: "Hiring insights",
    title: "Rethink the way your team screens candidates",
    description:
      "Learn how structured screening and skills assessments can help teams focus on the right candidates.",
    icon: Lightbulb,
    color: "bg-violet-soft text-violet",
    href: "/solutions",
    linkText: "Explore solutions",
  },
  {
    category: "Guides",
    type: "Product walkthrough",
    title: "From job creation to a qualified shortlist",
    description:
      "Follow the connected hiring journey and see how repetitive early-stage tasks can be automated.",
    icon: Video,
    color: "bg-teal-soft text-teal",
    href: "/how-it-works",
    linkText: "See how it works",
  },
] as const;

function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All resources");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredResources = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return resources.filter((resource) => {
      const matchesCategory =
        activeCategory === "All resources" || resource.category === activeCategory;

      const matchesSearch =
        !query ||
        resource.title.toLowerCase().includes(query) ||
        resource.description.toLowerCase().includes(query) ||
        resource.type.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-background text-ink">
      <Nav />

      <main className="overflow-hidden">
        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#f3f0ff] via-[#f7f8ff] to-[#e9fbfa]">
          <div className="aurora">
            <div className="blob b1" />
            <div className="blob b2" />
            <div className="blob b3" />
          </div>
          <div className="grid-fade" />

          <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-20 md:px-8 md:py-28 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative z-10 max-w-2xl">
              <span className="eyebrow">
                <span className="h-2 w-2 rounded-full bg-teal" />
                THE CANDIDHR RESOURCE HUB
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[62px]">
                Better hiring starts with
                <span className="text-gradient block">better insights.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground md:text-lg">
                Explore practical hiring guides, product insights, customer stories and tools
                designed to help your team make smarter recruitment decisions.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#explore-resources"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-violet px-6 text-sm font-bold text-white shadow-violet transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Explore resources
                  <ArrowRight size={17} />
                </a>

                <Link
                  to="/book-a-demo"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-violet/20 bg-white/70 px-6 text-sm font-bold text-ink transition hover:border-violet hover:text-violet"
                >
                  Talk to our team
                  <ArrowUpRight size={17} />
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-muted-foreground">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet" />
                  Practical hiring knowledge
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                  Product resources
                </span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet" />
                  Tools for hiring teams
                </span>
              </div>
            </div>

            {/* HERO VISUAL */}
            <div className="relative mx-auto w-full max-w-[510px]">
              <div className="absolute -left-10 top-10 h-44 w-44 rounded-full bg-violet-300/30 blur-3xl" />
              <div className="absolute -bottom-10 right-0 h-52 w-52 rounded-full bg-teal-300/30 blur-3xl" />

              <div className="relative rounded-[30px] border border-white/80 bg-white/65 p-4 shadow-soft backdrop-blur-xl sm:p-6">
                <div className="flex items-center justify-between border-b border-border/70 pb-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet">
                      CandidHR insights
                    </p>
                    <h2 className="mt-1 text-xl font-extrabold text-ink">
                      The hiring knowledge hub
                    </h2>
                  </div>
                  <div className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-soft text-violet">
                    <BookOpen size={21} />
                  </div>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="rounded-2xl border border-violet/10 bg-white p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-soft text-violet">
                        <FileText size={20} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-violet">
                          Hiring guides
                        </p>
                        <p className="mt-1 font-bold text-ink">Build a better hiring process</p>
                      </div>
                      <ArrowUpRight size={18} className="text-muted-foreground" />
                    </div>
                  </div>

                  <div className="rounded-2xl border border-teal/15 bg-white p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal-soft text-teal">
                        <Lightbulb size={20} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-teal">
                          Hiring insights
                        </p>
                        <p className="mt-1 font-bold text-ink">Make every application count</p>
                      </div>
                      <ArrowUpRight size={18} className="text-muted-foreground" />
                    </div>
                  </div>

                  <div className="rounded-2xl border border-violet/10 bg-white p-4 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-soft text-violet">
                        <Calculator size={20} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-violet">
                          Hiring tools
                        </p>
                        <p className="mt-1 font-bold text-ink">Understand your hiring costs</p>
                      </div>
                      <ArrowUpRight size={18} className="text-muted-foreground" />
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-xl bg-ink px-4 py-3 text-white">
                  <span className="text-xs font-semibold text-white/80">
                    Knowledge that moves hiring forward
                  </span>
                  <Sparkles size={17} className="text-teal" />
                </div>
              </div>

              <div className="float-y absolute -right-3 top-20 hidden rounded-2xl border border-white bg-white px-4 py-3 shadow-soft sm:block lg:-right-8">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-soft text-teal">
                    <BriefcaseBusiness size={16} />
                  </span>
                  <div>
                    <p className="text-[10px] font-semibold text-muted-foreground">Built for</p>
                    <p className="text-xs font-extrabold text-ink">Hiring teams</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO STRIP */}
        <section className="border-b border-border/70 bg-white">
          <div className="mx-auto grid max-w-[1240px] gap-6 px-6 py-8 sm:grid-cols-3 sm:px-8">
            {[
              {
                icon: BookOpen,
                title: "Learn",
                description: "Explore practical recruitment knowledge.",
              },
              {
                icon: Lightbulb,
                title: "Discover",
                description: "Get to know smarter hiring approaches.",
              },
              {
                icon: Calculator,
                title: "Take action",
                description: "Use tools to make informed decisions.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-center gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-violet-soft text-violet">
                    <Icon size={21} />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-ink">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* FEATURED RESOURCE */}
        <section className="bg-surface py-20 md:py-24">
          <div className="mx-auto max-w-[1240px] px-6 md:px-8">
            <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow">START HERE</span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
                  Explore the CandidHR approach
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">
                  See how a connected recruitment workflow helps your team spend less time on
                  repetitive screening and more time meeting the right candidates.
                </p>
              </div>
              <Link
                to="/how-it-works"
                className="inline-flex items-center gap-2 text-sm font-bold text-violet transition hover:gap-3"
              >
                How it works <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid overflow-hidden rounded-[28px] border border-border/70 bg-white shadow-soft lg:grid-cols-[1.05fr_0.95fr]">
              <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-ink p-8 text-white md:p-11">
                <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet/40 blur-3xl" />
                <div className="absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-teal/20 blur-3xl" />

                <div className="relative">
                  <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-teal">
                    Featured overview
                  </span>
                  <h3 className="mt-7 max-w-lg text-3xl font-extrabold leading-tight md:text-4xl">
                    From job created to a shortlist worth meeting.
                  </h3>
                  <p className="mt-4 max-w-md text-sm leading-7 text-white/70">
                    Discover the seven-step hiring journey powered by CandidHR.ai.
                  </p>
                </div>

                <Link
                  to="/how-it-works"
                  className="relative mt-9 inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-ink transition hover:bg-teal"
                >
                  Explore the workflow <ArrowRight size={17} />
                </Link>
              </div>

              <div className="flex flex-col justify-center gap-4 p-7 md:p-10">
                {[
                  ["01", "Create the job", "Start with a clear role and requirements."],
                  ["02", "Source and screen", "Find relevant talent and evaluate applications."],
                  ["03", "Assess and interview", "Understand candidate skills and potential."],
                  ["04", "Build your shortlist", "Give your team evidence-backed candidates."],
                ].map(([number, title, description]) => (
                  <div key={number} className="flex gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-soft text-xs font-extrabold text-violet">
                      {number}
                    </span>
                    <div className="border-b border-border/70 pb-4">
                      <h4 className="font-extrabold text-ink">{title}</h4>
                      <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* RESOURCE LIBRARY */}
        <section id="explore-resources" className="scroll-mt-24 bg-white py-20 md:py-24">
          <div className="mx-auto max-w-[1240px] px-6 md:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <span className="eyebrow">THE RESOURCE LIBRARY</span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
                Find what you need to
                <span className="text-gradient"> hire smarter.</span>
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground md:text-base">
                Browse resources by topic or search for something specific.
              </p>
            </div>

            {/* SEARCH */}
            <div className="mx-auto mt-9 max-w-xl">
              <div className="flex h-14 items-center gap-3 rounded-full border border-border bg-surface px-5 transition focus-within:border-violet focus-within:ring-4 focus-within:ring-violet/10">
                <Search size={19} className="shrink-0 text-muted-foreground" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search guides, insights, tools..."
                  className="h-full min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted-foreground"
                  aria-label="Search resources"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="rounded-full p-1 text-muted-foreground transition hover:bg-violet-soft hover:text-violet"
                  >
                    <X size={17} />
                  </button>
                )}
              </div>
            </div>

            {/* FILTERS */}
            <div className="mt-7 flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                    activeCategory === category
                      ? "border-violet bg-violet text-white shadow-violet"
                      : "border-border bg-white text-muted-foreground hover:border-violet/40 hover:bg-violet-soft hover:text-violet"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* CARDS */}
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredResources.map((resource, index) => {
                const Icon = resource.icon;

                return (
                  <article
                    key={`${resource.title}-${index}`}
                    className="group flex h-full flex-col rounded-[22px] border border-border/80 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-violet/30 hover:shadow-soft"
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={`grid h-12 w-12 place-items-center rounded-2xl ${resource.color}`}
                      >
                        <Icon size={22} />
                      </div>
                      <span className="rounded-full bg-surface px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        {resource.type}
                      </span>
                    </div>

                    <div className="mt-7 flex-1">
                      <p className="text-xs font-bold text-violet">{resource.category}</p>
                      <h3 className="mt-3 text-xl font-extrabold leading-snug text-ink transition group-hover:text-violet">
                        {resource.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-muted-foreground">
                        {resource.description}
                      </p>
                    </div>

                    <Link
                      to={resource.href}
                      className="mt-7 inline-flex items-center gap-2 border-t border-border/70 pt-5 text-sm font-bold text-ink transition group-hover:text-violet"
                    >
                      {resource.linkText}
                      <ArrowUpRight
                        size={17}
                        className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </article>
                );
              })}
            </div>

            {filteredResources.length === 0 && (
              <div className="mt-12 rounded-3xl border border-dashed border-border bg-surface px-6 py-14 text-center">
                <Search size={28} className="mx-auto text-muted-foreground" />
                <h3 className="mt-4 text-lg font-extrabold text-ink">No resources found</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Try another search term or choose a different category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("All resources");
                  }}
                  className="mt-5 text-sm font-bold text-violet hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 py-24">
          <div className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[32px] bg-violet-soft px-8 py-20 text-center">
            <div className="aurora">
              <div className="blob b1" />
              <div className="blob b2" />
            </div>

            <div className="relative">
              <h2 className="mx-auto max-w-3xl text-4xl font-extrabold leading-tight text-ink md:text-5xl">
                Put smarter hiring into practice.{" "}
                <span className="text-gradient">Build your next success story.</span>
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
                Bring your real hiring challenges. See how CandidHR.ai can help your team spend less
                time screening and more time meeting the right people.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Btn>
                  Book a demo <ArrowRight className="h-4 w-4" />
                </Btn>

                <Btn variant="ghost" href="/platform">
                  Explore platform
                </Btn>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
