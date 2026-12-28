// Page-specific hero panel, comparison rows and FAQs. Panel values are illustrative examples.
export type Kind = "score" | "status" | "flow" | "tiles";
type Pair = [string, string];
type Detail = { kind: Kind; panel: string; rows: Pair[]; compare: Pair[]; faqs: Pair[] };

const s = (text: string): Pair[] => text.split(";").map((x) => x.split("|") as Pair);
const d = (kind: Kind, panel: string, rows: string, compare: string, faqs: string): Detail => ({
  kind,
  panel,
  rows: s(rows),
  compare: s(compare),
  faqs: s(faqs),
});

export const DETAILS: Record<string, Detail> = {
  "ai-recruitment-software": d(
    "flow",
    "One role, end to end",
    "Source|Matches invited;Screen|Resumes scored;Assess|Tests completed;Interview|Video rounds reviewed;Shortlist|Ready for your team",
    "A separate tool for each stage|One connected workflow;Candidate data copied by hand|Results follow the candidate;Managers get a list of names|Managers get names with reasons",
    "Do we need to replace our ATS?|No. CandidHR.ai syncs two-way with your ATS.;Who makes the hiring decision?|Your team. The software prepares evidence for it.",
  ),
  "ai-resume-screening": d(
    "score",
    "Resume screen: Data Analyst",
    "Candidate A|92;Candidate B|84;Candidate C|71;Candidate D|48",
    "Only early applications get read|Every application is read;Keyword filters miss good people|Role intent and evidence are scored;Rejections are hard to explain|Each score has a reason",
    "Which formats are supported?|PDF and DOCX resumes, plus application answers.;Can we change the criteria?|Set the must-haves for each role before screening.",
  ),
  "candidate-assessment": d(
    "score",
    "Skill report: Backend role",
    "Problem solving|88;Coding|81;Databases|74;Aptitude|69",
    "Skills are claimed on a resume|Skills are shown in a test;One total score|A score for each skill;Unmonitored take-home tasks|Proctored sessions with flags",
    "When do candidates take tests?|On their own time.;Does a flag reject someone?|No. A person should review flagged behaviour.",
  ),
  "ai-video-interviews": d(
    "status",
    "Interview review",
    "Introduction|Transcribed;Role scenario|Transcribed;Technical question|Needs review;Candidate questions|Noted",
    "Days spent finding a slot|Candidates record when ready;Notes differ by interviewer|Same rubric for everyone;Feedback relies on memory|Recording and transcript available",
    "Can candidates get extra time?|Yes. Time, format and pause and resume can be set per candidate.;Can we watch the recording?|Yes. Reviewers can check the source behind a score.",
  ),
  "candidate-matching": d(
    "score",
    "Match list: Product Designer",
    "Candidate A|94;Candidate B|86;Candidate C|79",
    "Ranking by gut feel|Ranking against role needs;Signals spread across tools|Resume, test and interview side by side;No reason behind the order|Plain-language explanation",
    "Is a high match a hire?|No. It tells you who to look at first.;What feeds a match?|Screening, assessment and interview results.",
  ),
  "recruitment-automation": d(
    "status",
    "Today on this role",
    "Job posted|Done;Applications screened|Running;Test invitations|Running;Shortlist approval|Waiting for you",
    "Posting board by board|Post once;Chasing candidates by email|Invitations go out automatically;Updating the ATS by hand|Statuses and notes sync",
    "What stays manual?|Approving the job, the rubric and who moves forward.;How soon can we start?|Free and Growth teams with standard ATS sync are live in minutes.",
  ),
  "talent-pool-management": d(
    "status",
    "Pool: Frontend engineers",
    "Strong finalist, spring|Revisit;Assessed, not placed|Keep warm;Asked to be removed|Delete;Record past retention|Review",
    "Good applicants are forgotten|They are easy to revisit;Each opening starts from zero|Start with known people;Old data piles up|Retention rules apply",
    "Who should stay in a pool?|People with relevant evidence who agreed to be contacted.;How long should records be kept?|Follow your privacy policy and local law.",
  ),
  "recruitment-analytics": d(
    "tiles",
    "Hiring snapshot (example)",
    "Days to shortlist|6;Applications|420;Passed screening|18%;Offers accepted|3 of 4",
    "Reports built by hand|Measures reviewed regularly;Delays noticed late|Slow stages are visible;Opinions about what works|Numbers to discuss",
    "Which measure comes first?|Time to shortlist, because it shows where early effort goes.;Are small numbers reliable?|Treat them with care and look at trends.",
  ),
  integrations: d(
    "status",
    "Connections",
    "Greenhouse|Two-way sync;Lever|Two-way sync;Workday|Two-way sync;Job boards|1,000+",
    "Exporting spreadsheets|Records sync both ways;Two places to check|Your ATS stays current;A new system to adopt|Keep the one you have",
    "How many ATS platforms?|153, including SAP SuccessFactors and Zoho Recruit.;What if ours is missing?|We can build a sync on Enterprise.",
  ),
  "high-volume-hiring": d(
    "tiles",
    "Support drive (example)",
    "Applicants|3,200;Screened|3,200;Tests sent|640;To interview|90",
    "Sampling the pile|Reading every application;Interview calendars fill up|Self-paced first rounds;Standards drift when busy|One rubric throughout",
    "Do candidates need to book a slot?|No. They complete rounds when it suits them.;What should we define first?|Deal-breakers such as location, shift and eligibility.",
  ),
  "technical-hiring": d(
    "score",
    "Candidate: Java developer",
    "Core Java|86;Data structures|78;SQL|72;System design|61",
    "Engineers screen resumes|Tests narrow the field;Panels repeat basic questions|Panels probe known gaps;Skill judged by job titles|Skill judged by evidence",
    "Should tests replace interviews?|No. They show what to discuss.;How long should a test be?|Short enough to respect the candidate and cover the essentials.",
  ),
  "skills-based-hiring": d(
    "status",
    "Role skills: Sales lead",
    "Negotiation|Essential;Pipeline planning|Essential;Coaching|Essential;Industry knowledge|Nice to have",
    "Degree used as a shortcut|Ability is tested directly;Vague requirements|Named skills and levels;Different bar per interviewer|Shared rubric",
    "How many skills should we list?|Four to six essentials is workable.;Does experience still matter?|Yes, as evidence of the skills.",
  ),
  "campus-graduate-hiring": d(
    "flow",
    "Campus drive plan",
    "Invite|Share with the cohort;Assess|Aptitude and coding;Interview|Video round;Offer|Panel meets finalists",
    "Judging near-identical resumes|Comparing demonstrated ability;Panels travel to every campus|First rounds run online;Students wait without news|Clear next steps",
    "What if students have no experience?|Assess aptitude and fundamentals.;How do we treat campuses fairly?|Use the same test and rubric for all.",
  ),
  "recruitment-agencies": d(
    "status",
    "Client roles",
    "Client A: Accountant|Shortlist sent;Client B: Developer|Testing;Client C: Sales|Screening",
    "Each client role starts from scratch|A repeatable flow per role;Profiles sent without context|Scores and reasons attached;Recruiters stretched thin|Early checks run automatically",
    "Can we use our own brand?|White label is available on premium plans.;Can criteria differ by client?|Yes. Criteria are set per role.",
  ),
  "enterprise-hiring": d(
    "status",
    "Workspace controls",
    "Single sign-on|Enterprise;Role permissions|Granular;Audit trail|On record;Custom fields|Enterprise",
    "Every unit hires differently|Shared rubrics and workflow;Unclear who saw what|Permissions and audit trails;Disconnected systems|ATS sync",
    "How long is setup?|Typically one to two weeks.;Is it audited?|CandidHR.ai is SOC 2 Type II certified.",
  ),
  guides: d(
    "flow",
    "A better process in a week",
    "Day 1|Write the scorecard;Day 2|Agree deal-breakers;Day 3|Draft questions;Day 4|Brief interviewers",
    "Copying an old job description|Start from outcomes;Unplanned interview chats|Prepared, scored questions;Debating before scoring|Score first, then discuss",
    "Who are these for?|Recruiters and hiring managers.;Do they require CandidHR.ai?|No. They work with any process.",
  ),
  glossary: d(
    "tiles",
    "Common shorthand",
    "ATS|Tracking system;JD|Job description;SSO|Single sign-on;CV|Resume",
    "Screening|Checking applications against requirements;Assessment|Testing a skill;Sourcing|Finding people who have not applied yet",
    "Screening or shortlisting?|Screening filters applications; a shortlist is who you will meet.;Time to hire or time to fill?|Hire starts with the candidate; fill starts with the opening.",
  ),
  "reports-templates": d(
    "status",
    "Template library",
    "Job description|Copy below;Interview scorecard|Copy below;Candidate email|Copy below;Research reports|Coming later",
    "Blank page every time|Start from an outline;Feedback in free text|Scored by skill;Candidates hear nothing|A clear status message",
    "Can we edit them?|Yes. Adapt them to your role and policies.;When do reports arrive?|No date has been announced.",
  ),
  "trust-security": d(
    "status",
    "Protection at a glance",
    "SOC 2 Type II|Certified;Data in transit|Encrypted;Data at rest|Encrypted;Record access|Role-based",
    "Shared logins|Individual, role-based access;No history of changes|Audit logs;Data kept indefinitely|Regional retention controls",
    "How do we request security documents?|Email info@candidhr.ai.;Who can see candidate records?|People your permissions allow.",
  ),
  "responsible-ai": d(
    "flow",
    "How a score is used",
    "Criteria|Set by your team;Evaluation|AI applies the rubric;Explanation|Reasons shown;Decision|Made by a person",
    "Accepting a score blindly|Check the evidence;Criteria unrelated to the job|Job-related rubric;One format for everyone|Adjustments available",
    "Can bias be ruled out?|No system should promise that. Review criteria and outcomes regularly.;Can a score be challenged?|Yes. Your team can check and override it.",
  ),
  partners: d(
    "flow",
    "Starting a conversation",
    "Write to us|info@candidhr.ai;Introduce|Your clients and needs;Explore|A product walkthrough;Agree|Whether there is a fit",
    "A generic referral|A plan suited to your clients;Unclear responsibilities|Roles agreed up front;Disconnected software|Integration discussed early",
    "Is there a published partner programme?|Contact us to discuss current options.;What should we send?|Your company, clients and what you want to offer.",
  ),
};
