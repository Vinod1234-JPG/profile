/** All Vovalyx copy lives here — edit this file to change the content. */

export const VOVALYX_LINKS = {
  site: "https://www.vovalyx.in/",
  contact: "https://www.vovalyx.in/contact.html",
  careers: "https://www.vovalyx.in/careers.html",
} as const;

export const me = {
  name: "Vinod Patel",
  role: "CPO & QA Lead",
  email: "vinod@vovalyx.in",
};

export const pillars = [
  {
    tag: "CPO",
    title: "Product Direction",
    description:
      "I map user flows and shape what we build, so every product fits the way people actually work.",
  },
  {
    tag: "QA",
    title: "Quality Lead",
    description:
      "I catch edge cases and keep quality tight before anything ships.",
  },
  {
    tag: "DEV",
    title: "Design & Development",
    description:
      "I design interfaces and write code alongside the rest of the founding team.",
  },
];

export const founders = [
  {
    id: "01",
    initials: "YN",
    name: "Yashas N",
    role: "CEO & Software Developer",
    bio: "Sets the product direction and ships alongside the team — building AI-enabled web products in TypeScript, Next.js and NestJS.",
    link: "https://github.com/yashas1519-pixel",
    linkLabel: "View GitHub",
  },
  {
    id: "02",
    initials: "VD",
    name: "Vishesh G Devanur",
    role: "COO & Software Developer",
    bio: "Runs day-to-day operations and builds institutional platforms like the No-Due Portal.",
    link: "https://visheshgdevanur.vercel.app/",
    linkLabel: "View Portfolio",
  },
  {
    id: "03",
    initials: "BS",
    name: "Bhavish S",
    role: "CFO, CRO & Security Lead",
    bio: "Bridges code and security — building features while thinking several steps ahead about how systems get protected and hardened.",
    link: "https://iambhavishs.vercel.app/",
    linkLabel: "View Portfolio",
  },
  {
    id: "04",
    initials: "VP",
    name: "Vinod Patel",
    role: "CPO & QA Lead",
    bio: "Makes sure everything actually works — mapping user flows, catching edge cases and keeping quality tight before anything ships.",
    link: "https://profile-5yeo.vercel.app/",
    linkLabel: "View Portfolio",
  },
  {
    id: "05",
    initials: "VV",
    name: "Varshith V",
    role: "CTO & Full Stack Developer",
    bio: "Comfortable across the entire stack, moving between front end and back end to ship features end to end.",
    link: "https://varshith-v.vercel.app/",
    linkLabel: "View Portfolio",
  },
  {
    id: "06",
    initials: "YB",
    name: "Yashavanth BN",
    role: "CISO & QA Engineer",
    bio: "Builds features and then rigorously tests them — seeing both how something is made and how it can break.",
    link: "https://profile-delta-taupe.vercel.app/",
    linkLabel: "View Portfolio",
  },
];

export const culture = [
  {
    id: "01",
    title: "Autonomy",
    description:
      "No micromanagement. You own your work from the first line of code to production.",
  },
  {
    id: "02",
    title: "Craftsmanship",
    description:
      "From database indexes to UI micro-interactions, everything is engineered with intention.",
  },
  {
    id: "03",
    title: "Fast feedback",
    description:
      "What you ship is used in production — you see the impact in days, not quarters.",
  },
];

export const stats = [
  { value: "02", label: "Core Systems Deployed" },
  { value: "06+", label: "Engineers & Designers" },
  { value: "100%", label: "Independent & Self-Funded" },
  { value: "24H", label: "Typical Reply on New Enquiries" },
];

export const services = [
  {
    id: "01",
    title: "Digital products & web apps",
    description:
      "Dashboards, portals, internal tools and public platforms — purpose-built around the people who use them.",
  },
  {
    id: "02",
    title: "ERP & business systems",
    description:
      "One source of truth for student management, inventory, finance or HR, with role-aware access built in from day one.",
  },
  {
    id: "03",
    title: "Mobile & customer apps",
    description:
      "Offline-first apps for iOS and Android, designed for where, when and why someone opens them.",
  },
  {
    id: "04",
    title: "Automation & hardware",
    description:
      "Sensor-driven monitoring and automated workflows that remove repetitive manual work.",
  },
];

export const process = [
  {
    id: "01",
    title: "Understand & scope",
    description:
      "Stakeholder interviews, workflow friction analysis and a clear MVP definition.",
  },
  {
    id: "02",
    title: "Design & architect",
    description:
      "UX prototypes, database schema and API design before a line of code.",
  },
  {
    id: "03",
    title: "Build & iterate",
    description:
      "Bi-weekly sprint demos, CI/CD and testing — the product takes shape in the open.",
  },
  {
    id: "04",
    title: "Deploy & support",
    description:
      "Production launch, monitoring and ongoing improvements as the work evolves.",
  },
];

export const products: {
  title: string;
  category: string;
  description: string;
  link?: string;
}[] = [
  {
    title: "UniConv",
    category: "Productivity / SaaS",
    description:
      "Simple, powerful document and media tools — our own product, with Free and Pro tiers.",
  },
  {
    title: "No-Due Portal",
    category: "EdTech · Deployed",
    description:
      "Clearance, fines and payments in one understandable flow — in production at MIT Mysore.",
  },
  {
    title: "AcadOps",
    category: "EdTech · Deployed",
    description:
      "The governance-first operating system for a college's academic life.",
  },
  {
    title: "MITM PlacePro",
    category: "EdTech",
    description:
      "Campus placement management — admin, student and company dashboards.",
    link: "https://mitm-placepro.vercel.app/",
  },
  {
    title: "MRF",
    category: "Research",
    description:
      "Maharaja Research Foundation — research admissions and management portal.",
    link: "https://www.mitmresearch.in/",
  },
  {
    title: "College ERP",
    category: "Education",
    description:
      "Student records, attendance, marks, exams and administration as one dependable system.",
    link: "https://www.vovalyx.in/knowledge.html",
  },
];

export const solutionCategories = [
  "Operations",
  "People & services",
  "Commerce",
  "Apps & automation",
] as const;

export type SolutionCategory = (typeof solutionCategories)[number];

export const solutions: {
  code: string;
  title: string;
  category: SolutionCategory;
  description: string;
  tags: string[];
}[] = [
  {
    code: "HMS",
    title: "Hotel Management",
    category: "Operations",
    description:
      "Run a property from one screen — rooms, reservations and guests in sync.",
    tags: ["Reservations", "Check-in / out", "Housekeeping", "Guest billing"],
  },
  {
    code: "ERP",
    title: "Business ERP",
    category: "Operations",
    description:
      "One source of truth for a company’s operations, end to end.",
    tags: ["Purchase", "Sales", "Finance", "Reports"],
  },
  {
    code: "POS",
    title: "Billing & POS",
    category: "Operations",
    description:
      "Fast counter billing and invoicing that keeps every payment accounted for.",
    tags: ["GST invoices", "POS counter", "Receipts", "Payments"],
  },
  {
    code: "INV",
    title: "Inventory & Stock",
    category: "Operations",
    description: "Know what is in stock, where it is and when to reorder.",
    tags: ["Warehouses", "Purchase orders", "Low-stock alerts"],
  },
  {
    code: "CRM",
    title: "CRM & Leads",
    category: "People & services",
    description:
      "Capture every lead and move it through the pipeline to a closed deal.",
    tags: ["Lead capture", "Pipeline", "Follow-ups"],
  },
  {
    code: "HR",
    title: "HRMS & Payroll",
    category: "People & services",
    description:
      "Employees, attendance, leave and salaries without the spreadsheets.",
    tags: ["Attendance", "Leave", "Payroll"],
  },
  {
    code: "HIS",
    title: "Hospital & Clinic",
    category: "People & services",
    description:
      "Patient records, appointments and billing for clinics and hospitals.",
    tags: ["Patient records", "Appointments", "Prescriptions", "Billing"],
  },
  {
    code: "SMS",
    title: "School Management",
    category: "People & services",
    description: "Admissions, attendance, fees and results for schools.",
    tags: ["Admissions", "Fees", "Attendance", "Results"],
  },
  {
    code: "SHOP",
    title: "E-commerce Store",
    category: "Commerce",
    description:
      "Online stores with catalogue, cart, payments and order tracking.",
    tags: ["Catalogue", "Cart & checkout", "Orders"],
  },
  {
    code: "KOT",
    title: "Restaurant & Café",
    category: "Commerce",
    description: "From table order to kitchen to bill — one smooth flow.",
    tags: ["Table orders", "KOT", "Kitchen display", "Billing"],
  },
  {
    code: "BOOK",
    title: "Booking & Appointments",
    category: "Commerce",
    description: "Self-serve slot booking with scheduling and reminders.",
    tags: ["Slot booking", "Scheduling", "Reminders"],
  },
  {
    code: "PROP",
    title: "Real Estate & Property",
    category: "Commerce",
    description:
      "Listings, tenants, rent collection and maintenance requests.",
    tags: ["Listings", "Tenants", "Rent", "Maintenance"],
  },
  {
    code: "GST",
    title: "Accounting & GST",
    category: "Apps & automation",
    description: "Ledgers, GST-ready records and financial reports.",
    tags: ["Ledgers", "GST", "Reports"],
  },
  {
    code: "APP",
    title: "Mobile Apps",
    category: "Apps & automation",
    description: "Android and iOS apps for customers and staff.",
    tags: ["Android", "iOS", "Offline-first"],
  },
  {
    code: "FLEET",
    title: "Logistics & Fleet",
    category: "Apps & automation",
    description: "Dispatch, deliveries and vehicles, tracked in real time.",
    tags: ["Dispatch", "Deliveries", "Vehicle tracking"],
  },
  {
    code: "IOT",
    title: "IoT & Automation",
    category: "Apps & automation",
    description:
      "Sensor monitoring and automated workflows that remove manual work.",
    tags: ["Sensors", "Dashboards", "Automation"],
  },
];
