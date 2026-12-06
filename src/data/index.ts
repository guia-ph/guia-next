export const NAV_ITEMS = [
  { title: 'The math', link: '#calculator' },
  { title: 'Services', link: '#services' },
  { title: 'Standard', link: '#standard' },
  { title: 'Process', link: '#process' },
  { title: 'Contact', link: '#contact' },
];

export const CONTACT_EMAIL = 'guia.va.team@gmail.com';

/* ── the savings calculator ────────────────────────────────────────────
   The calculator works in whichever currency the visitor picks: rates are
   entered and read back in that currency, with a USD equivalent underneath.
   `perUsd` is how many units of the currency one US dollar buys — indicative
   figures for an estimate, not a live feed. Update them when they drift. */

export const CALCULATOR_DEFAULTS = {
  hourlyRate: 30,
  hoursPerWeek: 40,
  vaHourlyRate: 10,
};

export interface Currency {
  code: string;
  symbol: string;
  label: string;
  perUsd: number;
}

export const CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', label: 'United States (USD)', perUsd: 1 },
  { code: 'CAD', symbol: 'CA$', label: 'Canada (CAD)', perUsd: 1.37 },
  { code: 'GBP', symbol: '£', label: 'United Kingdom (GBP)', perUsd: 0.79 },
  { code: 'EUR', symbol: '€', label: 'Europe (EUR)', perUsd: 0.92 },
  { code: 'AUD', symbol: 'A$', label: 'Australia (AUD)', perUsd: 1.52 },
  { code: 'NZD', symbol: 'NZ$', label: 'New Zealand (NZD)', perUsd: 1.66 },
  { code: 'SGD', symbol: 'S$', label: 'Singapore (SGD)', perUsd: 1.34 },
  { code: 'AED', symbol: 'AED ', label: 'United Arab Emirates (AED)', perUsd: 3.67 },
  { code: 'PHP', symbol: '₱', label: 'Philippines (PHP)', perUsd: 58.5 },
];

export const HERO_SPECS = [
  { label: 'Onboarding', value: '15–20 business days' },
  { label: 'Commitment', value: 'Month to month' },
  { label: 'Overlap', value: 'Your working day' },
];

/* ── sections ──────────────────────────────────────────────────────────── */

export const SERVICES = [
  {
    number: '01',
    title: 'Engineering support',
    description:
      'Remote engineers for frontend, backend, integrations and cloud. They join your standups, work your tickets and report into your lead — without the hiring overhead of a local req.',
    tags: ['Frontend development', 'Backend development', 'API integrations', 'Cloud & DevOps'],
  },
  {
    number: '02',
    title: 'Tech virtual assistance',
    description:
      'Operators who know modern tooling: the CRM, the board, the docs, the inbox. They hold the day-to-day so your engineers stay on the build.',
    tags: ['CRM & admin support', 'Project coordination', 'Technical documentation', 'Customer operations'],
  },
  {
    number: '03',
    title: 'Specialised services',
    description:
      'Narrow skills, hired for a phase rather than a headcount plan: test coverage, automation, interface work, data hygiene.',
    tags: ['QA testing', 'Automation support', 'UI/UX assistance', 'Data & system management'],
  },
];

export const STANDARDS = [
  {
    number: '01',
    title: 'Matched on the work',
    description:
      'We shortlist against your actual workflows, not keyword overlap. You interview, you choose, you hold final say.',
  },
  {
    number: '02',
    title: 'On your clock',
    description: 'Placements commit to your working day, PST through CET. Standups, not overnight handoffs.',
  },
  {
    number: '03',
    title: 'Paperwork on us',
    description:
      'Contracts, local compliance, payroll and HR sit with Guia. You get one invoice and a person who shows up.',
  },
  {
    number: '04',
    title: 'No lock-in',
    description:
      "Month to month. Scale up a seat, pause one, or replace a fit that isn't working — without a renegotiation.",
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Strategy call',
    description:
      'Thirty minutes on what your team actually spends its hours on, and which of those hours belong in a remote seat. You leave with a number, whether or not you hire us.',
  },
  {
    number: '02',
    title: 'Talent matching',
    description:
      "We handpick from our pool of pre-vetted Filipino professionals and send you a short slate — skills, experience, and how they'd sit in your team. You interview whoever you want.",
  },
  {
    number: '03',
    title: 'Onboarding',
    description:
      'Most clients finalise a selection and start onboarding inside 15–20 business days. Contracts, equipment checks, compliance and payroll are handled on our side.',
  },
  {
    number: '04',
    title: 'Ongoing support',
    description:
      'Regular check-ins with you and with them, cover when someone is out, and a replacement slate if the fit turns out wrong. Escalations come to us, not to your ops lead.',
  },
];

export const SECTORS = [
  {
    sector: 'E‑commerce & retail',
    roles: 'Customer support, order processing, returns, inventory and listing upkeep',
  },
  {
    sector: 'Real estate',
    roles: 'Property management admin, lead follow-up, listing coordination, tenant comms',
  },
  {
    sector: 'Healthcare & medical',
    roles: 'Medical billing, patient scheduling, records and insurance follow-through',
  },
  {
    sector: 'Legal services',
    roles: 'Legal research, document preparation, case file management, intake',
  },
  {
    sector: 'Accounting & finance',
    roles: 'Bookkeeping, reconciliations, AP/AR, month-end reporting support',
  },
  {
    sector: 'Technology & SaaS',
    roles: 'Engineering seats, QA and release support, technical support, internal tooling',
  },
  {
    sector: 'Marketing agencies',
    roles: 'Content production, social scheduling, campaign coordination, reporting',
  },
];

export const CLIENT_NOTE = {
  quote:
    'The team boosted our email engagement to 20% and click-through from flat to 5–7%. They run it now — I look at the numbers on Mondays.',
  author: 'Theodore M.',
  position: 'CEO, NOM Media',
  spec: [
    { label: 'Sector', value: 'Marketing agency' },
    { label: 'Scope', value: 'Email & lifecycle marketing' },
  ],
};

export const CONTACT_SPECS = [
  { label: 'Email', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { label: 'Hours', value: 'Mon–Fri, 9:00–18:00 PST' },
  { label: 'Base', value: 'Fully remote — talent pool in the Philippines' },
  { label: 'Terms', value: 'Month to month, no placement fee' },
];

export const FAQ_ITEMS = [
  {
    question: 'How much does a seat actually cost?',
    answer:
      'Guia seats run around $18,000 a year, fully loaded — one invoice covering the placement, payroll, local compliance and HR. Against a $60,000 local salary that is roughly 70% off the payroll line, before you count benefits, desk and recruitment fees.',
  },
  {
    question: 'How long until someone is working?',
    answer:
      'Most clients finalise a selection and start onboarding inside 15–20 business days: a thirty-minute strategy call, a short slate of pre-vetted candidates, interviews on your side, then onboarding on ours.',
  },
  {
    question: 'Are there long-term contracts?',
    answer:
      'No. Placements are month to month. Scale up a seat, pause one, or replace a fit that is not working — two weeks of notice and no renegotiation, no placement fee.',
  },
  {
    question: 'What hours do placements keep?',
    answer:
      'Yours. Placements commit to your working day anywhere from PST through CET, so the work happens in standups and shared hours rather than overnight handoffs.',
  },
  {
    question: 'How do you vet candidates?',
    answer:
      'We shortlist against your actual workflows rather than keyword overlap, and every candidate comes out of a pool we have already screened for skills and communication. You interview whoever you want and hold final say.',
  },
  {
    question: 'What if the fit turns out wrong?',
    answer:
      'We send a replacement slate at no extra cost, and cover the seat while the handover happens. Escalations and performance conversations come to us, not to your ops lead.',
  },
];

/* ── request form (/book) ──────────────────────────────────────────────── */

export const RADIO_FIELDS = [
  {
    title: 'What kind of seat do you need?',
    radioArray: [
      { name: 'Engineering support', value: 'engineering' },
      { name: 'Technical virtual assistance', value: 'tech-va' },
      { name: 'Admin & customer operations', value: 'operations' },
      { name: 'Specialised services (QA, data, UI)', value: 'specialised' },
      { name: 'Multiple roles', value: 'multiple' },
    ],
    formKey: '_service',
  },
  {
    title: 'How many hours per week?',
    radioArray: [
      { name: 'Part-time (20 hours/week)', value: 'part-time' },
      { name: 'Full-time (40 hours/week)', value: 'full-time' },
      { name: 'Flexible hours', value: 'flexible' },
      { name: 'Multiple seats', value: 'multiple-seats' },
    ],
    formKey: '_hours',
  },
  {
    title: 'What is your sector?',
    radioArray: [
      { name: 'E-commerce & retail', value: 'ecommerce' },
      { name: 'Real estate', value: 'real-estate' },
      { name: 'Healthcare & medical', value: 'healthcare' },
      { name: 'Legal services', value: 'legal' },
      { name: 'Technology & SaaS', value: 'technology' },
      { name: 'Other', value: 'other' },
    ],
    formKey: '_industry',
  },
  {
    title: 'When do you want to start?',
    radioArray: [
      { name: 'Immediately', value: 'immediate' },
      { name: 'Within 2 weeks', value: 'two-weeks' },
      { name: 'Within a month', value: 'one-month' },
      { name: 'Just exploring options', value: 'exploring' },
    ],
    formKey: '_timeline',
  },
];

export const INPUT_FIELDS = [
  { label: 'Your name', name: 'first', required: true },
  { label: 'Phone', name: 'phone', type: 'tel', required: true },
  { label: 'Email', name: 'email', type: 'email', required: true },
  { label: 'Company name', name: 'company', required: true },
  { label: 'Company website', name: 'websiteUrl' },
];

export const BOOK_FORM_DEFAULT_STATE = {
  _service: null as string | null,
  _hours: null as string | null,
  _industry: null as string | null,
  _timeline: null as string | null,

  first: '',
  phone: '',
  email: '',
  company: '',
  websiteUrl: '',
  message: '',
};
