/**
 * All site copy lives here so it can be reviewed and edited in one place.
 * Items marked PLACEHOLDER must be confirmed before the site goes live.
 */

export const company = {
  name: "Batt Technologies",
  legalName: "Batt Technologies Nigeria Limited",
  shortName: "BATT",
  // PLACEHOLDER: replace with the year on the certificate of incorporation.
  founded: "20XX",
  // PLACEHOLDER: replace with the registered office city, e.g. "Lagos, Nigeria".
  location: "Nigeria",
  // PLACEHOLDER: replace with the company's real contact address.
  email: "hello@example.com",
  // PLACEHOLDER: replace with the company LinkedIn page URL.
  linkedin: "#",
  // PLACEHOLDER: link to the privacy policy once published.
  privacy: "#",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: ["Technology holding company", "Registered in Nigeria", "Built for the long term"],
  title: ["Building and backing", "ventures that last."],
  lead:
    "Batt Technologies Nigeria Limited is the parent company of a focused portfolio of businesses. We provide the governance, strategy and shared infrastructure that let each venture grow with discipline.",
  primaryCta: { label: "Explore our portfolio", href: "#portfolio" },
  secondaryCta: { label: "About the company", href: "#about" },
  tags: ["Governance", "Strategy", "Stewardship"],
};

export const about = {
  eyebrow: "About the company",
  title: ["One parent company.", "Distinct, focused ventures."],
  lead:
    "As a holding company, Batt Technologies owns and oversees its subsidiaries rather than competing with them. Each venture keeps its own brand, team and market focus, while the parent company sets standards and provides long-term direction.",
  pillars: [
    {
      title: "Governance & oversight",
      body: "Clear reporting lines, board-level oversight and documented policies across every company in the group.",
    },
    {
      title: "Strategy & capital",
      body: "We set group strategy, allocate resources deliberately and support each venture through its stages of growth.",
    },
    {
      title: "Shared infrastructure",
      body: "Common technology, finance and administrative functions help our ventures operate efficiently from day one.",
    },
  ],
};

export type Venture = {
  index: string;
  name: string;
  shortName: string;
  sector: string;
  tagline: string;
  description: string;
  href: string;
  domain: string;
  tone: "dark" | "light" | "accent";
};

export const portfolio = {
  eyebrow: "Our portfolio",
  title: ["Technology at the core", "of every venture."],
  lead:
    "Batt Technologies is a technology company. We build and back businesses that put technology to work for their customers, from data-driven financial intelligence to bespoke tailoring in Berlin. Each portfolio company keeps its own brand and team, with our technology, governance and support behind it.",
  ventures: [
    {
      index: "01",
      name: "Samuel Financial Intelligence",
      shortName: "SAMUELFIN",
      sector: "Financial intelligence",
      tagline: "Financial intelligence, built for clarity.",
      description:
        "A financial intelligence platform delivering market analysis, data and insight for people who make decisions that matter.",
      href: "https://samuelfin.com",
      domain: "samuelfin.com",
      tone: "dark",
    },
    {
      index: "02",
      name: "Batt Garbs",
      shortName: "BATT GARBS",
      sector: "Fashion & tailoring",
      tagline: "Bridal, occasionwear and personal tailoring in Berlin.",
      description:
        "A Berlin atelier offering bridal gowns, occasionwear, maternity tailoring and handmade clothing.",
      href: "https://battgarbs.de",
      domain: "battgarbs.de",
      tone: "light",
    },
  ] satisfies Venture[],
  next: {
    index: "03",
    title: "Your venture",
    body: "We are open to conversations with founders and partners whose work fits our long-term approach.",
    cta: { label: "Start a conversation", href: "#contact" },
  },
};

export const stats = {
  eyebrow: "At a glance",
  items: [
    { value: "02", label: "Portfolio companies" },
    { value: "02", label: "Sectors: finance & fashion" },
    { value: "02", label: "Markets: Nigeria & Germany" },
    { value: company.founded, label: "Year established" },
  ],
  why: {
    eyebrow: "Why Batt Technologies",
    title: "A steady parent for growing companies.",
    points: [
      { title: "Long-term ownership", body: "We build and hold. Our decisions are measured in years, not quarters." },
      { title: "Operator mindset", body: "We stay close to the work and support teams with practical help." },
      { title: "Governance first", body: "Accountability and transparency are built into how the group runs." },
      { title: "Room to specialise", body: "Each venture keeps the focus and identity its market needs." },
    ],
  },
};

export const cta = {
  eyebrow: "Work with us",
  title: ["Let’s build something", "that lasts."],
  body: "For partnership, investment or general enquiries about Batt Technologies and its portfolio companies, get in touch with our team.",
  primary: { label: "Get in touch", href: `mailto:${company.email}` },
  note: "We aim to respond within two business days.",
  side: ["Partnerships", "Investment", "Enquiries"],
};
