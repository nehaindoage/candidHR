import { useEffect, useState } from "react";
import { Footer } from "@/components/site/Footer";
import { Nav } from "@/components/site/Nav";
import { CalculatorView } from "./CalculatorView";
import { CheckoutView } from "./CheckoutView";
import { EnquiryView } from "./EnquiryView";
import { computePlan, INITIAL } from "./logic";
import "./plan.css";

const KEY = "candidhr-hiring-plan";

// The plan is kept for this browser tab so checkout and the Sales form show the same figures.
function usePlan() {
  const [state, set] = useState(INITIAL);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(KEY);
      if (saved) set({ ...INITIAL, ...JSON.parse(saved) });
    } catch {
      // Storage unavailable: start from the defaults.
    }
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try {
      sessionStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      // The page still works without storage.
    }
  }, [state, loaded]);
  return computePlan(state, (patch: object) => set((old) => ({ ...old, ...patch })));
}

export function CalculatorPage() {
  const v = usePlan();
  const [open, setOpen] = useState(false);
  return (
    <>
      <Nav />
      <main className="hiring-plan pb-24 lg:pb-0">
        <CalculatorView v={{ ...v, download: () => window.print() }} />
      </main>
      <Footer />
      {/* Mobile price bar, tap to expand */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card px-5 py-3 shadow-lift lg:hidden">
        {open && (
          <dl className="mb-3 max-h-[50vh] space-y-2 overflow-y-auto text-sm">
            {v.lines.map((l: { label: string; amount: string }) => (
              <div key={l.label} className="flex justify-between gap-3">
                <dt className="text-muted-foreground">{l.label}</dt>
                <dd className="font-bold text-ink">{l.amount}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="text-left"
          >
            <span className="block text-lg font-extrabold text-ink">
              {v.headlineText} <span className="text-xs">{v.headlineUnit}</span>
            </span>
            <span className="text-xs font-bold text-violet">
              {open ? "Hide details ▾" : "View details ▴"}
            </span>
          </button>
          <a
            href="/checkout"
            className="rounded-xl bg-violet px-5 py-3 text-sm font-bold text-white"
          >
            Proceed to purchase
          </a>
        </div>
      </div>
    </>
  );
}

export function CheckoutPage() {
  const v = usePlan();
  const [payNotice, setPayNotice] = useState(false);
  return (
    <>
      <Nav />
      <main className="hiring-plan">
        <CheckoutView v={{ ...v, payNotice, pay: () => setPayNotice(true) }} />
      </main>
      <Footer />
    </>
  );
}

export function EnquiryPage() {
  const v = usePlan();
  const [sent, setSent] = useState(false);
  const toggle = Object.fromEntries(
    v.entItems.map((e: { toggle: () => void }, i: number) => [
      ["jp", "ats", "ds", "ag"][i],
      e.toggle,
    ]),
  );
  const ent = Object.fromEntries(["jp", "ats", "ds", "ag"].map((k) => [k, !!v.ent[k]]));
  const send = () => {
    const fields = [
      ...document.querySelectorAll<HTMLInputElement>(
        ".hiring-plan input:not([type=checkbox]), .hiring-plan textarea",
      ),
    ];
    const details = fields.map(
      (f) =>
        `${f.closest("label")?.textContent || f.labels?.[0]?.textContent || f.type}: ${f.value}`,
    );
    const features = v.entItems
      .filter((e: { checked: boolean }) => e.checked)
      .map((e: { name: string | undefined }) => e.name);
    const body = [
      ...details,
      `Features: ${features.join(", ")}`,
      `Hiring volume: ${v.effText}`,
      `Model: ${v.modelName}`,
      `Estimate: ${v.recurringText} a year`,
    ].join("\n");
    window.location.href = `mailto:info@candidhr.ai?subject=Enterprise%20enquiry&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <>
      <Nav />
      <main className="hiring-plan">
        <EnquiryView v={{ ...v, ent, toggle, sent, notSent: !sent, send }} />
      </main>
      <Footer />
    </>
  );
}
