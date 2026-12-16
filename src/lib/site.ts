// Central business / SEO info. All values below are DUMMY placeholders —
// replace them with the real details before launch.
export const SITE = {
  name: "VeriDex",
  legalName: "VeriDex Solutions Pvt. Ltd.", // DUMMY
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.veridex.example", // DUMMY
  tagline: "Trusted Intelligence. Insurance Transformed.",
  description:
    "VeriDex Solutions delivers AI-powered claims verification, fraud detection and underwriting intelligence that helps insurers decide faster and with more confidence.",
  keywords: [
    "insurance technology",
    "insurtech",
    "claims verification",
    "insurance fraud detection",
    "underwriting automation",
    "claims automation",
    "insurance AI",
    "VeriDex",
  ],
  email: "hello@veridex.example", // DUMMY
  phone: "+91-00000-00000", // DUMMY
  address: {
    street: "123 Business Park, Sample Road", // DUMMY
    city: "Mumbai", // DUMMY
    region: "Maharashtra", // DUMMY
    postalCode: "400001", // DUMMY
    country: "IN",
  },
  geo: { latitude: 19.076, longitude: 72.8777 }, // DUMMY
  hours: "Mo-Fr 09:00-18:00",
  social: [
    "https://www.linkedin.com/company/veridex-dummy", // DUMMY
    "https://twitter.com/veridex_dummy", // DUMMY
  ],
  twitterHandle: "@veridex_dummy", // DUMMY
  themeColor: "#C24E20",
  // Paste the verification tokens from Google Search Console / Bing Webmaster here.
  verification: { google: "DUMMY-GOOGLE-VERIFICATION-TOKEN", bing: "DUMMY-BING-TOKEN" },
} as const;

export const PAGES = [
  { path: "/", title: "Home", priority: 1.0, description: "VeriDex Solutions — AI-powered claims verification, fraud detection and underwriting intelligence for modern insurers." },
  { path: "/about", title: "About", priority: 0.8, description: "Meet VeriDex: our mission, story and the team building trusted intelligence for the insurance industry." },
  { path: "/products", title: "Products", priority: 0.9, description: "Explore the VeriDex product portfolio: Distribution, Policy and Underwriting, Accounting and Billing, Claims and Legal, connected by shared services, APIs and data." },
  { path: "/solutions", title: "Solutions", priority: 0.9, description: "Explore VeriDex solutions for claims verification, fraud detection, underwriting and policy intelligence." },
  { path: "/industries", title: "Industries", priority: 0.8, description: "See how VeriDex serves life, health, motor, property and general insurers with tailored intelligence." },
  { path: "/contact", title: "Contact", priority: 0.7, description: "Get in touch with the VeriDex team for questions, partnerships or a personalised walkthrough." },
  { path: "/try-demo", title: "Try Demo", priority: 0.9, description: "Request a free VeriDex demo and see claims verification and fraud detection in action." },
  { path: "/buy-now", title: "Buy Now", priority: 0.9, description: "Choose a VeriDex plan, create your account and get started with insurance intelligence today." },
] as const;

export const pageMeta = (path: string) => PAGES.find((p) => p.path === path)!;
