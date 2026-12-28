export type InfoPageData = {
  eyebrow: string;
  title: string;
  accent: string;
  lead: string;
  heading: string;
  cards: [string, string][];
  steps?: string[];
  related: [string, string][];
};

const demo: [string, string] = ["Book a demo", "/book-a-demo"];
const platform: [string, string] = ["Product overview", "/platform"];
const how: [string, string] = ["How it works", "/how-it-works"];
const screening: [string, string] = ["AI resume screening", "/ai-resume-screening"];
const assess: [string, string] = ["Candidate assessment", "/candidate-assessment"];
const video: [string, string] = ["AI video interviews", "/ai-video-interviews"];

export const PAGES: Record<string, InfoPageData> = {
  "ai-recruitment-software": {
    eyebrow: "Product",
    title: "AI recruitment software for",
    accent: "everything before round one.",
    lead: "Source, screen, assess and interview candidates in one connected flow, then hand your team a ranked shortlist.",
    heading: "One workflow instead of separate tools",
    cards: [
      ["Source", "Search a 2B+ profile pool and post once to 1,000+ job boards."],
      [
        "Evaluate",
        "Screen resumes, run proctored tests and hold AI video interviews against the same role criteria.",
      ],
      ["Decide", "Review scores, recordings and reasons before your team chooses who to meet."],
    ],
    steps: [
      "Approve the job and rubric",
      "Candidates are screened, assessed and interviewed",
      "Your team reviews the ranked shortlist",
    ],
    related: [platform, how, demo],
  },
  "ai-resume-screening": {
    eyebrow: "Product",
    title: "Read every resume,",
    accent: "not just the first hundred.",
    lead: "Each application is scored against the role and checked for deal-breakers before a recruiter opens it.",
    heading: "Screening your team can check",
    cards: [
      ["Role intent, not keywords", "Profiles are scored on skills, seniority and evidence."],
      ["Common formats", "PDF and DOCX resumes are read alongside application answers."],
      [
        "Explained results",
        "Each placement comes with a plain-language reason that can be challenged.",
      ],
    ],
    steps: [
      "Define must-haves for the role",
      "Applications are scored as they arrive",
      "Recruiters review and confirm the ranking",
    ],
    related: [assess, ["Candidate matching", "/candidate-matching"], demo],
  },
  "candidate-assessment": {
    eyebrow: "Product",
    title: "See the skill",
    accent: "before the interview.",
    lead: "Proctored aptitude and coding tests that candidates complete in their own time.",
    heading: "Evidence for each skill",
    cards: [
      ["Scored per skill", "Calibrated tests report each skill separately rather than one total."],
      ["Coding and aptitude", "Match the test to what the role actually asks for."],
      ["Proctoring", "Unusual behaviour during a session is flagged for human review."],
    ],
    related: [video, ["Technical hiring", "/technical-hiring"], demo],
  },
  "ai-video-interviews": {
    eyebrow: "Product",
    title: "First-round interviews",
    accent: "without calendar tennis.",
    lead: "Candidates record when it suits them. Rounds are transcribed and analysed against your rubric.",
    heading: "Comparable, reviewable rounds",
    cards: [
      ["Same questions", "Every candidate for a role is asked to show the same things."],
      ["Transcripts and recordings", "Reviewers can check the source behind any score."],
      [
        "Flexible for candidates",
        "Extra time, format changes and pause and resume can be set per candidate.",
      ],
    ],
    related: [assess, ["Responsible AI", "/responsible-ai"], demo],
  },
  "candidate-matching": {
    eyebrow: "Product",
    title: "Match people to",
    accent: "what the role needs.",
    lead: "Combine resume, assessment and interview signals into one ranked list for each job.",
    heading: "Why a candidate ranks where they do",
    cards: [
      ["Sourced matches", "Matching talent from the profile pool can be invited to apply."],
      ["Combined signals", "Screening, test and interview evidence sit side by side."],
      ["Plain reasons", "Hiring managers see why, not only a number."],
    ],
    related: [screening, ["Talent pool management", "/talent-pool-management"], demo],
  },
  "recruitment-automation": {
    eyebrow: "Product",
    title: "Automate the repeat work,",
    accent: "keep the decisions.",
    lead: "Job descriptions, posting, invitations, screening and first rounds move forward without manual chasing.",
    heading: "What runs on its own",
    cards: [
      [
        "Drafting and posting",
        "Turn a few lines into a job description and post it to 1,000+ boards.",
      ],
      ["Invitations", "Matching candidates are invited to take the next step."],
      ["ATS sync", "Shortlists, statuses and notes land in the ATS you already use."],
    ],
    steps: ["Create the job", "Let sourcing and screening run", "Step in to approve the shortlist"],
    related: [how, ["Integrations", "/integrations"], demo],
  },
  "talent-pool-management": {
    eyebrow: "Product",
    title: "Keep good candidates",
    accent: "within reach.",
    lead: "Organise the people you have already sourced and evaluated so the next opening does not start from zero.",
    heading: "Make past effort count",
    cards: [
      ["Revisit strong applicants", "Look again at people who came close for an earlier role."],
      ["Keep context", "Scores and reasons give a later recruiter a starting point."],
      ["Respect candidates", "Set retention rules and remove records when you should."],
    ],
    related: [
      ["Candidate matching", "/candidate-matching"],
      ["Trust and security", "/trust-security"],
      demo,
    ],
  },
  "recruitment-analytics": {
    eyebrow: "Product",
    title: "Know where your hiring",
    accent: "slows down.",
    lead: "Track the measures that show whether your process is getting faster, fairer and better.",
    heading: "Questions worth measuring",
    cards: [
      ["Time to shortlist", "How long does it take from opening a job to having people to meet?"],
      ["Stage conversion", "Where do candidates drop out or get filtered?"],
      ["Cost per hire", "What does each hire cost in time, tools and fees?"],
    ],
    related: [["Cost per hire calculator", "/cost-per-hire-calculator"], platform, demo],
  },
  integrations: {
    eyebrow: "Product",
    title: "Works with the",
    accent: "tools you already use.",
    lead: "Two-way sync with 153 ATS platforms and posting to 1,000+ job boards.",
    heading: "No need to replace your ATS",
    cards: [
      [
        "Applicant tracking",
        "Greenhouse, Lever, Workday, SAP SuccessFactors, Zoho Recruit and more.",
      ],
      ["Job boards", "Post once and reach boards and your careers page."],
      ["Custom sync", "If your ATS is not listed, we can build a sync on Enterprise."],
    ],
    related: [platform, ["Enterprise hiring", "/enterprise-hiring"], demo],
  },
  "high-volume-hiring": {
    eyebrow: "Solutions",
    title: "Thousands of applicants,",
    accent: "the same careful read.",
    lead: "Screen, test and interview large applicant groups without adding recruiter headcount.",
    heading: "Built for volume",
    cards: [
      ["Every application scored", "No one is skipped because the queue got long."],
      ["Self-paced rounds", "Candidates do not wait for an interview slot."],
      ["Ranked output", "Recruiters start with the strongest evidence."],
    ],
    related: [screening, video, demo],
  },
  "technical-hiring": {
    eyebrow: "Solutions",
    title: "Check technical skill",
    accent: "before engineers give up an afternoon.",
    lead: "Coding and aptitude tests plus structured interviews narrow the field before your team joins.",
    heading: "Protect engineering time",
    cards: [
      ["Coding assessments", "Proctored tests tied to the role."],
      ["Skill-level scores", "See strengths and gaps separately."],
      ["Evidence for panels", "Start the technical round with specific follow-ups."],
    ],
    related: [assess, ["Technology & IT", "/technology"], demo],
  },
  "skills-based-hiring": {
    eyebrow: "Solutions",
    title: "Hire for what people",
    accent: "can do.",
    lead: "Agree the skills that matter, then evaluate every candidate against them.",
    heading: "From pedigree to evidence",
    cards: [
      ["Clear rubric", "Write down the skills and levels the role needs."],
      ["Test the skills", "Use assessments and structured interviews as proof."],
      ["Compare fairly", "Judge everyone on the same criteria."],
    ],
    steps: [
      "List the essential skills",
      "Choose how each will be shown",
      "Review candidates against that list",
    ],
    related: [assess, ["Guides", "/guides"], demo],
  },
  "campus-graduate-hiring": {
    eyebrow: "Solutions",
    title: "Run campus drives",
    accent: "without the backlog.",
    lead: "Early-career applicants have short resumes, so let assessments and interviews show their potential.",
    heading: "For graduate intakes",
    cards: [
      ["Drive-ready", "Invite a whole cohort and let them complete rounds in their own time."],
      ["Potential over history", "Aptitude and coding tests add signal a resume cannot."],
      ["One shortlist", "Compare candidates from different campuses on the same criteria."],
    ],
    related: [assess, ["High volume hiring", "/high-volume-hiring"], demo],
  },
  "recruitment-agencies": {
    eyebrow: "Solutions",
    title: "Send clients shortlists",
    accent: "with the reasons attached.",
    lead: "Handle more roles for more clients while keeping each evaluation consistent.",
    heading: "For agency teams",
    cards: [
      ["Faster first pass", "Sourcing and screening run across open roles."],
      ["Client-ready evidence", "Share scores and reasons behind each name."],
      ["White label", "Available on premium plans."],
    ],
    related: [["Pricing", "/pricing"], ["Partners", "/partners"], demo],
  },
  "enterprise-hiring": {
    eyebrow: "Solutions",
    title: "One hiring standard",
    accent: "across every team.",
    lead: "Controls, integrations and support for organisations hiring across business units.",
    heading: "What large teams need",
    cards: [
      ["Access control", "Role-based permissions, SSO and audit logs."],
      ["Your systems", "ATS sync and custom fields."],
      ["Guided setup", "Enterprise setups typically take one to two weeks."],
    ],
    related: [["Trust and security", "/trust-security"], ["Integrations", "/integrations"], demo],
  },
  guides: {
    eyebrow: "Resources",
    title: "Short hiring guides",
    accent: "you can use this week.",
    lead: "Practical starting points for a clearer, more consistent process.",
    heading: "Start here",
    cards: [
      [
        "Write a role scorecard",
        "Name the outcomes of the first year, then the four to six skills behind them. Mark which are essential.",
      ],
      [
        "Run a structured interview",
        "Ask everyone the same core questions, score each answer before discussing, and record evidence.",
      ],
      [
        "Cut screening time",
        "Agree deal-breakers up front, screen against them first, and test skills before booking calls.",
      ],
    ],
    related: [
      ["Reports and templates", "/reports-templates"],
      ["Glossary", "/glossary"],
      ["All resources", "/resources"],
    ],
  },
  glossary: {
    eyebrow: "Resources",
    title: "Recruitment terms,",
    accent: "in plain words.",
    lead: "Short definitions of the language used across modern hiring.",
    heading: "Glossary",
    cards: [
      [
        "Applicant tracking system (ATS)",
        "Software that stores applications and tracks each candidate’s stage.",
      ],
      ["Cost per hire", "Total recruiting costs divided by the number of hires."],
      ["Proctoring", "Monitoring a test session to flag possible cheating."],
      ["Skills-based hiring", "Selecting on demonstrated abilities more than credentials."],
      ["Structured interview", "Same questions and scoring scale for every candidate."],
      ["Time to hire", "Days from a candidate entering the process to accepting an offer."],
    ],
    related: [
      ["Guides", "/guides"],
      ["All resources", "/resources"],
    ],
  },
  "reports-templates": {
    eyebrow: "Resources",
    title: "Templates to copy",
    accent: "into your next opening.",
    lead: "Simple outlines you can paste into your own documents. Research reports will be added here as they are published.",
    heading: "Templates",
    cards: [
      [
        "Job description",
        "Purpose of the role · What you will do · Essential skills · Nice to have · Location and pay · How we assess",
      ],
      [
        "Interview scorecard",
        "Skill · Question asked · Evidence heard · Score 1 to 4 · Reviewer and date",
      ],
      [
        "Candidate update email",
        "Hello [name], thank you for your time on [role]. Your application is now [status]. The next step is [step], by [date].",
      ],
    ],
    related: [
      ["Guides", "/guides"],
      ["Cost per hire calculator", "/cost-per-hire-calculator"],
      ["All resources", "/resources"],
    ],
  },
  "trust-security": {
    eyebrow: "Company",
    title: "How candidate data",
    accent: "is protected.",
    lead: "CandidHR.ai is SOC 2 Type II certified.",
    heading: "Security controls",
    cards: [
      [
        "Audited controls",
        "Independently audited across security, availability and confidentiality.",
      ],
      [
        "Encryption",
        "Candidate data is encrypted in transit and at rest, with regional retention controls.",
      ],
      [
        "Access and audit",
        "Granular permissions and full audit trails on candidate records and decisions.",
      ],
    ],
    related: [["Responsible AI", "/responsible-ai"], ["FAQ", "/faq"], demo],
  },
  "responsible-ai": {
    eyebrow: "Company",
    title: "AI that informs",
    accent: "people who decide.",
    lead: "Hiring affects lives, so scores should be explainable, checkable and open to challenge.",
    heading: "Our approach",
    cards: [
      ["Same criteria", "Candidates for a role are evaluated against one rubric."],
      ["Human review", "Your team can check and challenge any score."],
      ["Explanations", "Rankings come with plain-language reasons."],
      ["Accommodations", "Time and format can be adjusted per candidate."],
    ],
    related: [["Trust and security", "/trust-security"], ["FAQ", "/faq"], demo],
  },
  partners: {
    eyebrow: "Company",
    title: "Bring better hiring",
    accent: "to your clients.",
    lead: "We are glad to talk with teams whose customers hire. Write to info@candidhr.ai.",
    heading: "Who we would like to hear from",
    cards: [
      ["HR consultancies", "Advisers improving clients’ hiring processes."],
      ["Technology partners", "ATS and HR software teams interested in integration."],
      ["Staffing firms", "Agencies that want to evaluate candidates at scale."],
    ],
    related: [
      ["Recruitment agencies", "/recruitment-agencies"],
      ["Integrations", "/integrations"],
      demo,
    ],
  },
};

export function infoHead(slug: string) {
  const p = PAGES[slug]!;
  return {
    meta: [
      { title: `${p.title} ${p.accent} | CandidHR.ai` },
      { name: "description", content: p.lead },
    ],
  };
}
