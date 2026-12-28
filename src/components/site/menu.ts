type Item = [label: string, to: string];

export const MENU: {
  label: string;
  to: string;
  items?: Item[];
  extra?: Item;
  wide?: boolean;
  end?: boolean;
}[] = [
  {
    label: "Product",
    to: "/platform",
    wide: true,
    extra: ["How it works", "/how-it-works"],
    items: [
      ["Product Overview", "/platform"],
      ["AI Recruitment Software", "/ai-recruitment-software"],
      ["AI Resume Screening", "/ai-resume-screening"],
      ["Candidate Assessment", "/candidate-assessment"],
      ["AI Video Interviews", "/ai-video-interviews"],
      ["Candidate Matching", "/candidate-matching"],
      ["Recruitment Automation", "/recruitment-automation"],
      ["Talent Pool Management", "/talent-pool-management"],
      ["Recruitment Analytics", "/recruitment-analytics"],
      ["Integrations", "/integrations"],
    ],
  },
  {
    label: "Solutions",
    to: "/solutions",
    extra: ["All solutions", "/solutions"],
    items: [
      ["High Volume Hiring", "/high-volume-hiring"],
      ["Technical Hiring", "/technical-hiring"],
      ["Skills-Based Hiring", "/skills-based-hiring"],
      ["Campus & Graduate Hiring", "/campus-graduate-hiring"],
      ["Recruitment Agencies", "/recruitment-agencies"],
      ["Enterprise Hiring", "/enterprise-hiring"],
    ],
  },
  {
    label: "Industries",
    to: "/industries",
    extra: ["All industries", "/industries"],
    items: [
      ["Technology & IT", "/technology"],
      ["BFSI", "/industries/financial-services"],
      ["Healthcare", "/industries/healthcare"],
      ["Manufacturing", "/industries/manufacturing"],
      ["Retail", "/industries/retail"],
      ["Logistics", "/industries/logistics"],
    ],
  },
  { label: "Customers", to: "/customer-stories" },
  {
    label: "Resources",
    to: "/resources",
    end: true,
    extra: ["FAQ", "/faq"],
    items: [
      ["Resources / Blog", "/resources"],
      ["Calculators", "/cost-per-hire-calculator"],
      ["Guides", "/guides"],
      ["Glossary", "/glossary"],
      ["Reports and Templates", "/reports-templates"],
    ],
  },
  {
    label: "Company",
    to: "/about-us",
    end: true,
    items: [
      ["About", "/about-us"],
      ["Trust / Security", "/trust-security"],
      ["Responsible AI", "/responsible-ai"],
      ["Contact / Demo", "/book-a-demo"],
      ["Partners", "/partners"],
    ],
  },
];
