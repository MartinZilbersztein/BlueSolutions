/**
 * Blue Solutions — editorial-style content. Edit here to change the story.
 */

export const site = {
  name: "Blue Solutions",
  shortName: "Blue",
  tagline: "Digital studio for clarity under pressure.",
  description:
    "Blue Solutions is a digital agency that shapes web experiences through narrative, restraint, and craft — for teams who want their presence to feel inevitable.",
} as const;

export const logo = {
  src: "/img/logo.png",
  alt: "Blue Solutions",
} as const;

export const navLinks = [
  { label: "Belief", href: "#belief" },
  { label: "Your path", href: "#path" },
  { label: "A piece", href: "#piece" },
  { label: "FAQ", href: "#faq" },
  { label: "Hello", href: "#contact" },
] as const;

export const hero = {
  chapter: "01",
  chapterTitle: "Arrival",
  lines: ["The feed", "never pauses.", "Your site", "should."],
  sub:
    "We are the studio you call when the brief isn’t “make it pretty” — it’s make people understand why you exist, and what to do next.",
  primaryCta: "Follow the thread",
  primaryHref: "#belief",
  secondaryCta: "Cut to hello",
  secondaryHref: "#contact",
} as const;

export const belief = {
  headline: "Most websites don’t fail on looks. They fail on clarity.",
  subtext:
    "People leave when they’re unsure what you offer, who it’s for, or what to do next — so visits rarely turn into real conversations.",
  problems: [
    "Sites that look fine but don’t consistently bring in clients.",
    "Everything important still happens on WhatsApp or DMs because the site doesn’t guide anyone.",
    "An online presence with no system: no clear story, no obvious next step.",
  ] as const,
} as const;

export const pathSection = {
  chapter: "03",
  chapterTitle: "Orientation",
  heading: "What situation are you in?",
  sub: "Choose one. You’ll see how we usually think about it — then say hello when you’re ready.",
} as const;

export const paths = [
  {
    id: "new",
    label: "Starting or rebranding",
    short: "New company, new offer, or first serious site",
    response:
      "We nail the one sentence a visitor should remember before we design screens. That keeps the build honest: every block supports that idea.",
  },
  {
    id: "repair",
    label: "Fixing what’s live",
    short: "Slow, confusing, or underperforming",
    response:
      "We find where people drop off — message, structure, speed — and fix what moves outcomes. Not a full rebuild unless you actually need one.",
  },
  {
    id: "scale",
    label: "Outgrowing the basics",
    short: "More traffic, products, or moving parts",
    response:
      "We keep the experience clear as things get complex: simpler paths, steadier patterns, and tools that match how you work day to day.",
  },
] as const;

export type PathId = (typeof paths)[number]["id"];

export const signaturePiece = {
  chapter: "05",
  kicker: "The kind of result we aim for",
  title: "Clarity that moves people to act",
  role: "Relevant whether you sell services, products, or ideas",
  lede:
    "The specifics change from client to client, but the outcome we care about is steady: visitors understand who you are, why it matters, and what to do next — without you re-explaining everything in private messages.",
  body: "We align structure, language, and interaction so your site does real work for the business. Same bar for a studio, a clinic, or a growing team: trust, comprehension, and one clear next step.",
  footnote: "Placeholder visual — swap for imagery that fits your sector when you’re ready.",
} as const;

export const faqs = [
  {
    question: "How long does a project take?",
    answer:
      "Depends on scope. A focused site is often a few weeks; larger work takes longer. After a short call we’ll give a realistic range.",
  },
  {
    question: "Can I update the website after it’s finished?",
    answer:
      "Yes. You get a handoff you can maintain, or we can stay on for updates and iteration.",
  },
  {
    question: "Do you include hosting or domain?",
    answer:
      "We’ll point you to a simple setup and help you go live. Domain and hosting stay in your name.",
  },
  {
    question: "How much does a website cost?",
    answer:
      "No flat rate — it follows what you need. Tell us what you’re trying to achieve and we’ll answer with a clear range or proposal.",
  },
  {
    question: "Do you work with small businesses?",
    answer:
      "Yes, when you’re ready to treat the site as part of how you win work, not just a checkbox.",
  },
] as const;
export const contact = {
  chapter: "06",
  chapterTitle: "Closing",
  title: "Say hello",
  subtitle:
    "Tell us what you want to fix or launch. We read everything and reply with next steps — usually within one business day.",
  submitLabel: "Request a quote",
  projectTypes: [
    "New brand or launch",
    "Repair / performance",
    "Commerce or scale",
    "Something else",
  ] as const,
  formNote: "No pitch deck required. A paragraph and a link is enough to start.",
} as const;

export const footer = {
  line: "Built with restraint in mind.",
  social: [
    { label: "LinkedIn", href: "#" },
    { label: "X", href: "#" },
    { label: "Arena", href: "#" },
  ] as const,
  legal: "© {year} Blue Solutions. All rights reserved.",
} as const;
