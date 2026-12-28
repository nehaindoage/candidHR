// import { useState } from "react";
// import { Link } from "@tanstack/react-router";
// import logo from "@/assets/logo_HR.png";
// import { SignInDialog } from "@/components/site/SignInDialog";

// const LINKS: { label: string; to: any; hash?: string }[] = [
//   { label: "Platform", to: "/platform" as const },
//   { label: "How it works", to: "/how-it-works" as const },
//   { label: "Solutions", to: "/solutions" as const },
//   { label: "Industries", to: "/industries" as const },
//   { label: "Customer stories", to: "/customer-stories" as const }
//   { label: "FAQ", to: "/faq" as const },
// ];

// export function Nav() {
//   const [signInOpen, setSignInOpen] = useState(false);

//   return (
//     <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
//       <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-6">
//         <Link
//           to="/"
//           className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-ink"
//         >
//           <img src={logo} alt="" className="h-8 w-auto" />
//           <span className="hidden sm:inline">
//             CandidHR<span className="text-violet">.ai</span>
//           </span>
//         </Link>
//         <nav className="hidden gap-8 text-[14.5px] font-semibold text-ink md:flex">
//           {LINKS.map((l) =>
//             l.hash ? (
//               <Link
//                 key={l.label}
//                 to={l.to}
//                 hash={l.hash}
//                 className="transition-colors hover:text-violet"
//               >
//                 {l.label}
//               </Link>
//             ) : (
//               <Link
//                 key={l.label}
//                 to={l.to}
//                 className="transition-colors hover:text-violet"
//                 activeProps={{ className: "text-violet" }}
//               >
//                 {l.label}
//               </Link>
//             ),
//           )}
//         </nav>
//         <div className="flex items-center gap-2 sm:gap-3">
//           <button
//             type="button"
//             onClick={() => setSignInOpen(true)}
//             className="inline-flex h-10 items-center rounded-full border border-border bg-card px-3.5 text-[13px] font-bold text-ink transition hover:border-violet focus:outline-none focus-visible:ring-2 focus-visible:ring-violet sm:px-5 sm:text-sm"
//           >
//             Sign in
//           </button>
//           <Link
//             to="/book-a-demo"
//             className="inline-flex h-10 items-center rounded-full bg-ink px-4 text-[13px] font-bold text-ink-foreground transition hover:bg-ink/90 sm:px-5 sm:text-sm"
//           >
//             Book a demo
//           </Link>
//         </div>
//       </div>

//       <SignInDialog open={signInOpen} onOpenChange={setSignInOpen} />
//     </header>
//   );
// }

import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import logo from "@/assets/logo_HR.png";
import { SignInDialog } from "@/components/site/SignInDialog";
import { MENU } from "@/components/site/menu";

const ITEM =
  "block rounded-lg px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-violet/10 hover:text-violet";
const ACTIVE = { className: "bg-violet/10 text-violet" };

export function Nav() {
  const [signInOpen, setSignInOpen] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [section, setSection] = useState<string | null>(null);
  const close = () => {
    setOpen(null);
    setMobileOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-6">
        {/* LOGO */}
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-ink"
        >
          <img src={logo} alt="" className="h-8 w-auto" />
          <span className="hidden sm:inline">
            CandidHR<span className="text-violet">.ai</span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-4 text-[14.5px] font-semibold text-ink lg:flex xl:gap-8">
          {MENU.map((m) =>
            !m.items ? (
              <Link
                key={m.label}
                to={m.to}
                className="transition-colors hover:text-violet"
                activeProps={{ className: "text-violet" }}
              >
                {m.label}
              </Link>
            ) : (
              <div
                key={m.label}
                className="relative"
                onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(m.label)}
                onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
                onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(null)}
              >
                <button
                  type="button"
                  aria-expanded={open === m.label}
                  // A mouse click keeps a hovered menu open; touch and keyboard toggle it.
                  onClick={(e) => {
                    const mouse = (e.nativeEvent as PointerEvent).pointerType === "mouse";
                    setOpen(!mouse && open === m.label ? null : m.label);
                  }}
                  className="flex items-center gap-1 py-2 transition-colors hover:text-violet"
                >
                  {m.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${open === m.label ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  className={`absolute top-full z-50 pt-3 transition-all duration-200 ${m.wide ? "w-[480px]" : "w-64"} ${m.end ? "right-0" : "left-0"} ${open === m.label ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"}`}
                >
                  <div className="rounded-xl border border-border bg-background p-2 shadow-xl">
                    <div className={m.wide ? "grid grid-cols-2" : ""}>
                      {m.items.map(([label, to]) => (
                        <Link key={to} to={to} onClick={close} className={ITEM} activeProps={ACTIVE}>
                          {label}
                        </Link>
                      ))}
                    </div>
                    {m.extra && (
                      <div className="mt-2 border-t border-border pt-2">
                        <Link to={m.extra[1]} onClick={close} className={ITEM} activeProps={ACTIVE}>
                          {m.extra[0]}
                        </Link>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ),
          )}
        </nav>

        {/* ACTION BUTTONS */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setSignInOpen(true)}
            className="inline-flex h-10 items-center rounded-full border border-border bg-card px-3.5 text-[13px] font-bold text-ink transition hover:border-violet focus:outline-none focus-visible:ring-2 focus-visible:ring-violet sm:px-5 sm:text-sm"
          >
            Sign in
          </button>

          <Link
            to="/book-a-demo"
            className="inline-flex h-10 items-center rounded-full bg-ink px-4 text-[13px] font-bold text-ink-foreground transition hover:bg-ink/90 sm:px-5 sm:text-sm"
          >
            Book a demo
          </Link>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-card text-ink lg:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-b border-border bg-background px-6 py-3 shadow-xl lg:hidden"
        >
          {MENU.map((m) =>
            !m.items ? (
              <Link key={m.label} to={m.to} onClick={close} className="block py-3 font-semibold text-ink">
                {m.label}
              </Link>
            ) : (
              <div key={m.label} className="border-b border-border/60">
                <button
                  type="button"
                  aria-expanded={section === m.label}
                  onClick={() => setSection(section === m.label ? null : m.label)}
                  className="flex w-full items-center justify-between py-3 font-semibold text-ink"
                >
                  {m.label}
                  <ChevronDown size={16} className={section === m.label ? "rotate-180" : ""} />
                </button>
                {section === m.label && (
                  <div className="pb-3">
                    {[...m.items, ...(m.extra ? [m.extra] : [])].map(([label, to]) => (
                      <Link key={to} to={to} onClick={close} className={ITEM} activeProps={ACTIVE}>
                        {label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ),
          )}
        </nav>
      )}

      <SignInDialog open={signInOpen} onOpenChange={setSignInOpen} />
    </header>
  );
}
