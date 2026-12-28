/* eslint-disable */
// @ts-nocheck
// Pricing rules copied from the supplied UI. Edit the values in `C` to change prices.
export const INITIAL = {
  emp: "500",
  hires: "80",
  model: "hire",
  iv: "video",
  aiCount: "500",
  qR: null,
  qA: null,
  qV: null,
  qI: "0",
  useV: true,
  useI: false,
  wa: false,
  waN: null,
  users: 3,
  billing: "annual",
  ent: {},
};

export function computePlan(state, setState) {
  const C = {
    pct: 0.2,
    perHire: 3320,
    r: 18,
    a: 68,
    v: 98,
    i: 198,
    up: 100,
    rPH: 50,
    aPH: 25,
    iPH: 15,
    incUsers: 3,
    userM: 1500,
    waSetup: 10000,
    waPer: 5,
    gst: 0.18,
  };
  const s = state;
  const monthlyEnabled = false;
  const r2 = (n) => Math.round(n * 100) / 100;
  const money = (n) =>
    "₹" +
    r2(n).toLocaleString("en-IN", {
      minimumFractionDigits: r2(n) % 1 ? 2 : 0,
      maximumFractionDigits: 2,
    });
  const int = (n) => Math.round(n).toLocaleString("en-IN");
  const parse = (v) => {
    if (v === "" || v === null || v === undefined) return { empty: true, n: 0, bad: false };
    const n = Number(v);
    const bad = !Number.isFinite(n) || n < 0 || Math.floor(n) !== n;
    return { empty: false, n: bad ? 0 : n, bad };
  };
  const E = parse(s.emp),
    H = parse(s.hires);
  let inputError = false,
    inputErrorText = "";
  if (E.bad || H.bad) {
    inputError = true;
    inputErrorText = "Please enter whole numbers of 0 or more.";
  } else if (E.empty && H.empty) {
    inputError = true;
    inputErrorText = "Enter your number of employees or your expected hires per year.";
  }
  const floorHires = Math.ceil(Math.round(E.n * C.pct * 1e6) / 1e6);
  const eff = Math.max(H.n, floorHires);
  const floorApplied = !E.empty && floorHires > H.n && !H.empty;
  let effExplain = "";
  if (!E.empty && !H.empty)
    effExplain =
      "Greater of your " +
      int(H.n) +
      " expected hires and " +
      int(floorHires) +
      " (20% of " +
      int(E.n) +
      " employees).";
  else if (!E.empty) effExplain = "20% of " + int(E.n) + " employees, rounded up.";
  else if (!H.empty) effExplain = "Based on your " + int(H.n) + " expected hires.";
  const floorNote =
    "We've used " +
    int(eff) +
    " rather than " +
    int(H.n) +
    ", because 20% of your workforce is higher.";

  const aR = eff * C.rPH,
    aA = eff * C.aPH,
    aI = eff * C.iPH;
  const isHire = s.model === "hire";
  // per-hire interview split
  const aiReq = parse(s.aiCount).n;
  let aiUsed = s.iv === "ai" ? aI : s.iv === "both" ? Math.min(aiReq, aI) : 0;
  const aiOver = s.iv === "both" && aiReq > aI;
  const vid = aI - aiUsed;
  const upgrade = aiUsed * C.up;
  const base = eff * C.perHire;

  // per-candidate volumes
  const qR = s.qR === null ? aR : parse(s.qR).n;
  const qA = s.qA === null ? aA : parse(s.qA).n;
  const qV = s.useV ? (s.qV === null ? aI : parse(s.qV).n) : 0;
  const qI = s.useI ? parse(s.qI).n : 0;
  const cR = qR * C.r,
    cA = qA * C.a,
    cV = qV * C.v,
    cI = qI * C.i;
  const candTotal = cR + cA + cV + cI;

  // requested coverage for comparison
  const req = isHire ? { r: aR, a: aA, v: vid, i: aiUsed } : { r: qR, a: qA, v: qV, i: qI };
  const sR = Math.max(0, req.r - aR),
    sA = Math.max(0, req.a - aA);
  const aiIn = Math.min(req.i, aI),
    vIn = Math.min(req.v, aI - aiIn);
  const ovV = req.v - vIn,
    ovI = req.i - aiIn;
  const hireUpg = aiIn * C.up;
  const overage = sR * C.r + sA * C.a + ovV * C.v + ovI * C.i;
  const hireCmp = base + hireUpg + overage;
  const candCmp = req.r * C.r + req.a * C.a + req.v * C.v + req.i * C.i;
  const hasShortfall = !isHire && overage > 0;
  const parts = [];
  if (sR) parts.push(int(sR) + " resume screenings");
  if (sA) parts.push(int(sA) + " assessments");
  if (ovV) parts.push(int(ovV) + " video interviews");
  if (ovI) parts.push(int(ovI) + " AI interviews");
  const shortfallText =
    "Your volumes go beyond the per-hire allowance by " +
    parts.join(", ") +
    ". The Per Hire figure includes " +
    money(overage) +
    " of extra credits at per-candidate rates to cover this.";

  // shared add-ons
  const users = s.users,
    addU = Math.max(0, users - C.incUsers);
  const userAnnual = addU * C.userM * 12;
  const waDefault = isHire ? aR : qR;
  const waN = s.waN === null ? waDefault : parse(s.waN).n;
  const waUsage = s.wa ? waN * C.waPer : 0;
  const oneTime = s.wa ? C.waSetup : 0;
  const addOns = waUsage + userAnnual;

  const screening = isHire ? base + upgrade : candTotal;
  const discount = 0;
  const recurring = screening + addOns - discount;
  const firstYear = recurring + oneTime;
  const gst = firstYear * C.gst;
  const monthly = monthlyEnabled && s.billing === "monthly";
  const payToday = monthly ? (recurring / 12 + oneTime) * (1 + C.gst) : firstYear + gst;
  const ok = !inputError && eff > 0;

  // savings
  const diff = Math.abs(hireCmp - candCmp);
  const hireBetter = hireCmp <= candCmp;
  const pct = candCmp > 0 ? (diff / Math.max(hireCmp, candCmp)) * 100 : 0;
  const bestName = hireBetter ? "Per Hire Pricing" : "Per Candidate Screening";
  const saveHeadline = !ok
    ? "Enter your hiring needs to compare plans."
    : diff < 1
      ? "Both models cost the same for your screening needs."
      : "Based on your screening requirements, " +
        bestName +
        " could save you " +
        money(diff) +
        " annually.";
  const saveSub =
    ok && diff >= 1 ? "That's " + pct.toFixed(2) + "% less for the same screening coverage." : "";
  const showSwitch = ok && diff >= 1 && (hireBetter ? !isHire : isHire);

  const seg = (on) =>
    "min-height: 40px; padding: 0 16px; border-radius: 8px; border: none; font-family: inherit; font-size: 14px; font-weight: 600; cursor: pointer; " +
    (on
      ? "background: #FFFFFF; color: #171B4D; box-shadow: 0 1px 3px rgba(23,27,77,0.15)"
      : "background: transparent; color: #454B63");
  const card = (on) =>
    "text-align: left; font-family: inherit; cursor: pointer; padding: 22px; border-radius: 14px; background: " +
    (on ? "#F4F3FF" : "#FFFFFF") +
    "; border: 1px solid " +
    (on ? "#6557F5" : "#E5E8F0") +
    "; box-shadow: " +
    (on ? "inset 0 0 0 1px #6557F5" : "none") +
    "; transition: all .15s";
  const radio = (on) =>
    "width: 20px; height: 20px; flex: none; border-radius: 50%; box-sizing: border-box; border: " +
    (on ? "6px solid #6557F5" : "2px solid #C9CEDD") +
    "; background: #FFFFFF";

  const row = (key, label, price, val, step, max) => ({
    label,
    priceText: money(price),
    value: String(val),
    costText: money(val * price),
    step,
    max: String(Math.max(max, val, 100)),
    decLabel: "Decrease " + label,
    incLabel: "Increase " + label,
    sliderLabel: label + " slider",
    onChange: (e) => setState({ [key]: e.target.value }),
    dec: () => setState({ [key]: String(Math.max(0, val - step)) }),
    inc: () => setState({ [key]: String(val + step) }),
  });
  const candRows = [
    row("qR", "AI Resume Screening", C.r, qR, 100, aR * 2),
    row("qA", "Candidate Assessment", C.a, qA, 50, aA * 2),
  ];
  if (s.useV) candRows.push(row("qV", "Automated Video Interview", C.v, qV, 25, aI * 2));
  if (s.useI) candRows.push(row("qI", "AI Interview", C.i, qI, 25, aI * 2));

  const strong = "font-weight: 700; color: #171B4D; background: #F7F8FC";
  const cmpRows = [
    {
      label: "Annual base subscription",
      hire: money(base + hireUpg + overage),
      cand: money(candCmp),
    },
    {
      label: "Monthly equivalent",
      hire: money((base + hireUpg + overage) / 12),
      cand: money(candCmp / 12),
    },
    { label: "Resume screening", hire: int(Math.max(aR, req.r)), cand: int(req.r) },
    { label: "Assessments", hire: int(Math.max(aA, req.a)), cand: int(req.a) },
    { label: "Automated video interviews", hire: int(vIn + ovV), cand: int(req.v) },
    { label: "AI interviews", hire: int(aiIn + ovI), cand: int(req.i) },
    {
      label: "Add-on charges (WhatsApp)",
      hire: money(waUsage + oneTime),
      cand: money(waUsage + oneTime),
    },
    { label: "Additional user charges", hire: money(userAnnual), cand: money(userAnnual) },
    {
      label: "Total estimated (first year)",
      hire: money(hireCmp + addOns + oneTime),
      cand: money(candCmp + addOns + oneTime),
      rowStyle: strong,
    },
    {
      label: "Effective cost per planned hire",
      hire: eff ? money((hireCmp + addOns) / eff) : "—",
      cand: eff ? money((candCmp + addOns) / eff) : "—",
    },
  ].map((x) => ({ rowStyle: "", ...x }));

  const lines = [];
  lines.push({ label: "Effective hiring volume", sub: "", amount: int(eff) + " hires" });
  if (isHire) {
    lines.push({
      label: "Per Hire subscription",
      sub: int(eff) + " × ₹3,320",
      amount: money(base),
    });
    lines.push({ label: "Resume screening", sub: int(aR) + " included", amount: "Included" });
    lines.push({ label: "Assessments", sub: int(aA) + " included", amount: "Included" });
    lines.push({
      label: "Automated video interviews",
      sub: int(vid) + " included",
      amount: "Included",
    });
    if (aiUsed)
      lines.push({
        label: "AI interviews",
        sub: int(aiUsed) + " × ₹100 upgrade",
        amount: money(upgrade),
      });
  } else {
    lines.push({ label: "Resume screening", sub: int(qR) + " × ₹18", amount: money(cR) });
    lines.push({ label: "Assessments", sub: int(qA) + " × ₹68", amount: money(cA) });
    if (s.useV)
      lines.push({
        label: "Automated video interviews",
        sub: int(qV) + " × ₹98",
        amount: money(cV),
      });
    if (s.useI) lines.push({ label: "AI interviews", sub: int(qI) + " × ₹198", amount: money(cI) });
  }
  lines.push({
    label: "Login users",
    sub: "3 included" + (addU ? " + " + addU + " × ₹1,500/mo" : ""),
    amount: addU ? money(userAnnual) : "Included",
  });
  if (s.wa) {
    lines.push({
      label: "WhatsApp usage",
      sub: int(waN) + " applicants × ₹5",
      amount: money(waUsage),
    });
    lines.push({ label: "WhatsApp setup", sub: "One-time", amount: money(C.waSetup) });
  }

  const ents = [
    [
      "jp",
      "Job Portal Integration",
      "Connect your recruitment workflows with supported job portals.",
    ],
    [
      "ats",
      "ATS Integration",
      "Integrate CandidHR.ai with your existing Applicant Tracking System.",
    ],
    [
      "ds",
      "Deep Search – Global Talent Pool",
      "Discover relevant candidates from a global talent pool of 1.2 billion profiles using intelligent talent search.",
    ],
    [
      "ag",
      "Agency Mode",
      "Purpose-built for recruitment agencies managing multiple clients and hiring requirements.",
    ],
  ];
  const entItems = ents.map(([k, name, desc], idx) => ({
    name,
    desc,
    checked: !!s.ent[k],
    i1: idx === 0,
    i2: idx === 1,
    i3: idx === 2,
    i4: idx === 3,
    toggle: () => setState({ ent: { ...s.ent, [k]: !s.ent[k] } }),
  }));
  const entCount = Object.values(s.ent).filter(Boolean).length;
  const entNote = entCount
    ? entCount +
      " feature" +
      (entCount > 1 ? "s" : "") +
      " selected — we'll include them, with your plan, when you contact Sales."
    : "Tick the features you're interested in and we'll send them to Sales with your plan.";

  const P = true;
  const faqs = [
    {
      q: "What is the difference between per-hire and per-candidate pricing?",
      a: "Per Hire is a prepaid yearly plan priced by planned hires, with a fixed screening allowance for each hire. Per Candidate lets you choose exactly how many resume screenings, assessments and interviews you want, and you pay for each one.",
    },
    {
      q: "What is included in per-hire pricing?",
      a: "Each planned hire includes 50 AI resume screenings, 25 candidate assessments and 15 automated video interviews for the subscription year, plus 3 login users.",
    },
    {
      q: "What happens if I exceed my screening allowance?",
      a: "We let you know at 75%, 90% and 100% of your allowance. We never charge for extra usage without your approval. You can buy more credits at per-candidate rates.",
    },
    {
      q: "Can I purchase additional screening credits?",
      a: "Yes. Extra credits are priced at per-candidate rates: ₹18 per resume screening, ₹68 per assessment, ₹98 per automated video interview and ₹198 per AI interview.",
    },
    {
      q: "Can I change my subscription later?",
      a: "[Upgrade and downgrade policy to be confirmed.]",
      pending: P,
    },
    {
      q: "Can I add more users?",
      a: "Yes. Every plan includes 3 users. Extra users are ₹1,500 per user per month.",
    },
    {
      q: "What is the difference between Automated Video Interviews and AI Interviews?",
      a: "In an Automated Video Interview, candidates record answers to set questions. An AI Interview is a two-way conversation led by AI, with in-depth analysis and a recommendation.",
    },
    {
      q: "How long are candidate recordings retained?",
      a: "Proctoring video recordings are kept for 3 months and interview recordings for 6 months. Profiles, transcripts, reports and assessment results follow separate retention rules.",
    },
    {
      q: "Can I integrate CandidHR.ai with my ATS?",
      a: "Yes. ATS integration is part of CandidHR.ai Enterprise. Contact Enterprise Sales for pricing.",
    },
    {
      q: "Is GST included in the displayed price?",
      a: "No. Prices are shown excluding GST. GST is shown separately in your summary and at checkout.",
    },
    {
      q: "Can I purchase a subscription without speaking to Sales?",
      a: "Yes. Price your plan, then buy it online. Talking to Sales is only needed for Enterprise features.",
    },
    {
      q: "What happens to unused screening credits?",
      a: "[Credit expiry and rollover policy to be confirmed.]",
      pending: P,
    },
    {
      q: "Can I cancel my subscription?",
      a: "[Cancellation and refund policy to be confirmed.]",
      pending: P,
    },
  ].map((x) => ({ pending: false, ...x }));

  const set = (o) => () => setState(o);
  return {
    halfGstText: money(gst / 2),
    allowanceText: int(aR) + " · " + int(aA) + " · " + int(aI),
    waText: s.wa ? int(waN) + " applicants" : "Not added",
    ent: s.ent,
    emp: s.emp,
    hires: s.hires,
    onEmp: (e) => setState({ emp: e.target.value, qR: null, qA: null, qV: null, waN: null }),
    onHires: (e) => setState({ hires: e.target.value, qR: null, qA: null, qV: null, waN: null }),
    inputError,
    inputErrorText,
    effText: ok ? int(eff) : "—",
    effExplain: inputError ? "" : effExplain,
    floorApplied,
    floorNote,
    isHire,
    isCand: !isHire,
    isHireAria: String(isHire),
    isCandAria: String(!isHire),
    pickHire: set({ model: "hire" }),
    pickCand: set({ model: "cand" }),
    cardHireStyle: card(isHire),
    cardCandStyle: card(!isHire),
    radioHire: radio(isHire),
    radioCand: radio(!isHire),
    aRText: int(aR),
    aAText: int(aA),
    aIText: int(aI),
    ivVideo: set({ iv: "video" }),
    ivAi: set({ iv: "ai" }),
    ivBoth: set({ iv: "both", aiCount: String(Math.round(aI / 3)) }),
    ivVideoAria: String(s.iv === "video"),
    ivAiAria: String(s.iv === "ai"),
    ivBothAria: String(s.iv === "both"),
    segVideo: seg(s.iv === "video"),
    segAi: seg(s.iv === "ai"),
    segBoth: seg(s.iv === "both"),
    ivIsBoth: s.iv === "both",
    aiCount: s.aiCount,
    onAiCount: (e) => setState({ aiCount: e.target.value }),
    vidText: int(vid),
    aiOver,
    aiOverText:
      "Your interview allowance is " + int(aI) + ". We've capped AI Interviews at " + int(aI) + ".",
    aiUsedText: int(aiUsed),
    upgradeText: money(upgrade),
    useV: s.useV,
    useI: s.useI,
    toggleV: set({ useV: !s.useV }),
    toggleI: set({ useI: !s.useI }),
    candRows,
    candTotalText: money(candTotal),
    saveHeadline,
    saveSub,
    showSwitch,
    switchLabel: "Switch to " + bestName,
    switchToBest: set({ model: hireBetter ? "hire" : "cand" }),
    hasShortfall,
    shortfallText,
    cmpRows,
    waOn: s.wa,
    waAria: String(s.wa),
    toggleWa: set({ wa: !s.wa }),
    waTrack:
      "flex: none; width: 52px; height: 30px; border-radius: 999px; border: none; padding: 3px; cursor: pointer; display: flex; transition: background .15s; background: " +
      (s.wa ? "#6557F5" : "#C9CEDD") +
      "; justify-content: " +
      (s.wa ? "flex-end" : "flex-start"),
    waKnob:
      "width: 24px; height: 24px; border-radius: 50%; background: #FFFFFF; box-shadow: 0 1px 2px rgba(0,0,0,.2)",
    waNVal: String(waN),
    onWaN: (e) => setState({ waN: e.target.value }),
    waUsageText: money(waUsage),
    users,
    userDec: set({ users: Math.max(1, users - 1) }),
    userInc: set({ users: users + 1 }),
    usersNote: addU
      ? addU +
        " additional × ₹1,500/month = " +
        money(addU * C.userM) +
        "/month · " +
        money(userAnnual) +
        "/year"
      : "No additional users. Extra users are ₹1,500 per user per month.",
    entItems,
    entNote,
    faqs,
    modelName: isHire ? "Per Hire" : "Per Candidate",
    monthlyEnabled,
    billAnnual: set({ billing: "annual" }),
    billMonthly: set({ billing: "monthly" }),
    billAnnualAria: String(!monthly),
    billMonthlyAria: String(monthly),
    segAnnual: seg(!monthly),
    segMonthly: seg(monthly),
    headlineText: ok ? (monthly ? money(recurring / 12) : money(recurring)) : "—",
    headlineUnit: monthly ? "/ month" : "/ year",
    subHeadline: ok
      ? monthly
        ? money(recurring) + " annual commitment, billed monthly"
        : money(recurring / 12) + " / month equivalent · billed annually"
      : "Enter your hiring needs to see your price",
    effLine: ok ? "Excludes GST · " + int(eff) + " planned hires" : "",
    lines: ok ? lines : [],
    discountText: money(discount),
    recurringText: money(recurring),
    oneTimeText: money(oneTime),
    firstYearText: money(firstYear),
    gstText: money(gst),
    payTodayText: ok ? money(payToday) : "—",
    renewalText: money(recurring),
    perHireText: eff ? money(recurring / eff) : "—",
    commitText: "12 months",
    showSaveChip: ok && diff >= 1 && hireBetter === isHire,
    saveChip:
      "You're on the cheaper model for this coverage — " +
      money(diff) +
      " (" +
      pct.toFixed(2) +
      "%) less a year.",
  };
}
