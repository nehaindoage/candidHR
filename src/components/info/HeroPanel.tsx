import type { Kind } from "./details";

export function HeroPanel({
  kind,
  title,
  rows,
}: {
  kind: Kind;
  title: string;
  rows: [string, string][];
}) {
  return (
    <div className="rounded-[30px] border border-white/80 bg-white/70 p-6 shadow-soft backdrop-blur-xl">
      <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
        <h2 className="text-lg font-extrabold text-ink">{title}</h2>
        <span className="text-xs text-muted-foreground">Illustration</span>
      </div>
      <div className={`mt-5 grid gap-3 ${kind === "tiles" ? "grid-cols-2" : ""}`}>
        {rows.map(([label, value], i) => (
          <div key={label} className="rounded-2xl border border-border bg-card p-4">
            {kind === "tiles" ? (
              <>
                <p className="text-2xl font-extrabold text-violet">{value}</p>
                <p className="mt-1 text-xs font-semibold text-muted-foreground">{label}</p>
              </>
            ) : kind === "flow" ? (
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-violet-soft text-sm font-extrabold text-violet">
                  {i + 1}
                </span>
                <div>
                  <p className="font-bold text-ink">{label}</p>
                  <p className="text-xs text-muted-foreground">{value}</p>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-bold text-ink">{label}</span>
                  <span
                    className={
                      kind === "status"
                        ? "rounded-full bg-teal-soft px-3 py-1 text-xs font-bold text-ink"
                        : "font-extrabold text-violet"
                    }
                  >
                    {value}
                  </span>
                </div>
                {kind === "score" && (
                  <div className="mt-2 h-2 rounded-full bg-violet-soft">
                    <div className="h-2 rounded-full bg-violet" style={{ width: `${value}%` }} />
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
