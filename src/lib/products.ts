// Content for the /products page (from the VeriDex onboarding wireframe).

export type Module = {
  name: string;
  alias: string; // proposed product name
  tagline: string;
  description: string;
  bullets: string[];
  workflow: string;
  cta: string;
  planned?: boolean;
};

export type Domain = {
  id: string;
  name: string;
  summary: string;
  modulesLabel: string;
  planned?: boolean;
  cta: [string, string]; // [label, href]
  modules: Module[];
};

export const DOMAINS: Domain[] = [
  {
    id: "distribution",
    name: "Distribution",
    summary: "Bring submissions, quoting, and relationships into a connected distribution workflow.",
    modulesLabel: "Broker Portal, Quote Engine, CRM",
    cta: ["Buy Now", "/buy-now"],
    modules: [
      {
        name: "Broker Portal", alias: "Circle",
        tagline: "A connected starting point for insurance distribution.",
        description: "The VeriDex Broker Portal is designed to bring submission information, quote activity, and agency relationships into one connected workflow. It gives distribution teams a structured way to work with underwriting and keep the information behind each opportunity in context.",
        bullets: [
          "Organize submissions and the information needed for underwriting review.",
          "Connect quote activity with the wider distribution process.",
          "Maintain agency, producer, and party context.",
          "Support comparative-rating connections where included in the implementation.",
        ],
        workflow: "Submission information moves into quote and underwriting workflows, with policy status returned to distribution.",
        cta: "Discuss Broker Portal",
      },
      {
        name: "Quote Engine", alias: "Vector",
        tagline: "Connect the information behind every quote.",
        description: "The VeriDex Quote Engine is designed to coordinate quote inputs, workflow steps, and rating outputs. It helps align the quoting process with underwriting and product information so teams can work from a more consistent foundation.",
        bullets: [
          "Coordinate the inputs needed to prepare a quote.",
          "Connect quoting with underwriting and product context.",
          "Bring rating results into the quote workflow.",
          "Support a structured handoff between distribution and policy operations.",
        ],
        workflow: "Quote inputs connect to underwriting and rating; rating outputs return to the quote process.",
        cta: "Discuss Quoting",
      },
      {
        name: "CRM", alias: "Orbit",
        tagline: "Keep insurance relationships connected to the work.",
        description: "The VeriDex CRM capability is designed to organize party and relationship information alongside insurance workflows. It helps teams maintain the context behind customer, agency, and producer interactions as opportunities move through distribution.",
        bullets: [
          "Organize relevant party and relationship information.",
          "Connect relationship context with submission and quote activity.",
          "Support continuity across agency and producer workflows.",
        ],
        workflow: "Relationship information provides context for distribution activities and connected business processes.",
        cta: "Discuss Relationship Management",
      },
    ],
  },
  {
    id: "policy",
    name: "Policy and Underwriting",
    summary: "Connect the configuration, assessment, pricing, and administration of insurance products.",
    modulesLabel: "Underwriting, Product Studio, Rating, Agency and Policy Operations",
    cta: ["Buy Now", "/buy-now"],
    modules: [
      {
        name: "Underwriting", alias: "Triangle",
        tagline: "Bring information and underwriting work together.",
        description: "VeriDex Underwriting is designed to connect submission information, product context, rating, and review activity. It supports a clearer operating framework for teams evaluating risk and progressing work toward policy decisions.",
        bullets: [
          "Organize information used in underwriting review.",
          "Connect underwriting with product configuration and rating.",
          "Support coordinated review and decision workflows.",
          "Preserve connections to distribution and policy operations.",
        ],
        workflow: "Submission and risk information enter underwriting; product and rating context support the path toward policy decisions.",
        cta: "Discuss Underwriting",
      },
      {
        name: "Product Studio", alias: "Cube",
        tagline: "Give insurance products a connected configuration foundation.",
        description: "VeriDex Product Studio is designed to support insurance product configuration within the wider underwriting and policy environment. It connects product information with the workflows that use it, helping technology and business teams work from a shared product context.",
        bullets: [
          "Organize insurance product configuration.",
          "Connect product information with underwriting and rating.",
          "Support consistent product context across policy workflows.",
        ],
        workflow: "Product configuration informs underwriting, rating, and policy operations.",
        cta: "Discuss Product Configuration",
      },
      {
        name: "Rating", alias: "Prism",
        tagline: "Connect rating with the decisions that depend on it.",
        description: "VeriDex Rating is designed to connect premium calculation with quote, underwriting, and policy workflows. It provides a rating capability within the broader insurance product architecture so pricing information can move through the operating process with the relevant business context.",
        bullets: [
          "Support rating and premium calculation.",
          "Connect rating inputs with product and underwriting information.",
          "Return rating outputs to quote and policy workflows.",
        ],
        workflow: "Product and risk inputs feed rating; calculation results support quoting and policy activity.",
        cta: "Discuss Rating",
      },
      {
        name: "Agency and Policy Operations", alias: "Square",
        tagline: "Connect agency work with the policy lifecycle.",
        description: "VeriDex Agency and Policy Operations is designed to support agency workflows and policy administration in a connected environment. It brings policy records, endorsements, and renewals into the operating context used by distribution and underwriting teams.",
        bullets: [
          "Support agency workflows.",
          "Organize policy records.",
          "Support endorsement and renewal processes.",
          "Connect policy activity with underwriting, distribution, and billing.",
        ],
        workflow: "Policy activity connects distribution and underwriting decisions with ongoing policy administration and billing.",
        cta: "Discuss Policy Operations",
      },
    ],
  },
  {
    id: "billing",
    name: "Accounting and Billing",
    summary: "Connect insurance activity with billing, invoices, payments, and accounting information.",
    modulesLabel: "Accounting and Billing",
    cta: ["Buy Now", "/buy-now"],
    modules: [
      {
        name: "Accounting and Billing", alias: "Ledger",
        tagline: "Connect insurance operations with financial activity.",
        description: "VeriDex Accounting and Billing is designed to bring billing, invoicing, payments, and accounting information into the insurance lifecycle. It connects financial activity with business events so operational teams can work with a clearer view of the information moving between domains.",
        bullets: [
          "Support billing and invoicing workflows.",
          "Organize payment activity and status.",
          "Connect accounting information with relevant insurance transactions.",
          "Exchange information with policy and claims processes.",
        ],
        workflow: "Policy and other business events connect to billing and payment activity, with status information flowing back to the relevant teams.",
        cta: "Discuss Accounting and Billing",
      },
    ],
  },
  {
    id: "claims",
    name: "Claims",
    summary: "Planned capabilities to bring claim records, parties, reserves, and payments into the connected lifecycle.",
    modulesLabel: "Claims Management",
    planned: true,
    cta: ["Talk to VeriDex", "/contact"],
    modules: [
      {
        name: "Claims Management", alias: "Resolve", planned: true,
        tagline: "A connected foundation for claims work.",
        description: "VeriDex’s planned Claims Management capability brings claim records, parties, reserves, and payments into the wider insurance operating model. The product direction connects claims information with accounting and legal workflows so teams can work with a more complete business context.",
        bullets: [
          "Organize claim records and claim-party information.",
          "Support reserve and payment workflows.",
          "Connect claims activity with accounting and legal processes.",
          "Make relevant claims information available to the analytics foundation.",
        ],
        workflow: "Planned claims workflows connect claim activity with payment information, legal matters, and analytical use cases.",
        cta: "Discuss the Claims Roadmap",
      },
    ],
  },
  {
    id: "legal",
    name: "Legal",
    summary: "Coordinate legal cases, contracts, litigation, and compliance work with business context.",
    modulesLabel: "Legal and Compliance",
    cta: ["Buy Now", "/buy-now"],
    modules: [
      {
        name: "Legal and Compliance", alias: "Hex",
        tagline: "Connect legal work with the business it supports.",
        description: "VeriDex Legal and Compliance is designed to organize legal cases, contract information, litigation activity, and compliance work in a connected environment. It brings relevant business context into legal operations and supports coordination with other insurance functions.",
        bullets: [
          "Organize legal case information.",
          "Support contract management workflows.",
          "Coordinate litigation activity.",
          "Support regulatory and compliance work.",
          "Connect relevant legal status with claims processes.",
        ],
        workflow: "Relevant claim information connects to legal work, and legal status can return to the operational workflow.",
        cta: "Discuss Legal Operations",
      },
    ],
  },
];

export const SHARED: [string, string][] = [
  ["Intake and enrichment", "Prepare incoming information for connected business workflows."],
  ["Application experience", "Provide a consistent foundation for application interfaces."],
  ["Identity and tenant administration", "Organize tenant context, onboarding, user roles, and access administration."],
  ["Authentication", "Support controlled access to platform experiences."],
  ["Licensing and platform contracts", "Manage platform licensing and commercial contract context."],
  ["Workflow", "Coordinate process steps across business activities."],
  ["Task management", "Organize assigned work and its progress."],
  ["Business rules", "Apply configured rules within supported workflows."],
  ["Authorization policies", "Support policy-based access decisions."],
  ["API management", "Provide managed interfaces for connected services."],
  ["Partner integrations", "Connect supported partner services to relevant workflows."],
  ["Carrier integrations", "Support information exchange with participating carrier systems."],
  ["Marketplace direction", "Explore an ecosystem approach to connecting supported services."],
  ["Onboarding", "Support the introduction of customers and tenants to the platform."],
  ["Document management", "Organize business documents alongside operational work."],
  ["Document generation", "Generate documents from configured templates and information."],
  ["Communications", "Support email and SMS communications in connected workflows."],
  ["Reporting and alerts", "Surface operational information and relevant notifications."],
  ["OCR and data extraction", "Use AI-assisted extraction to prepare document information for review and use."],
  ["LLM gateway", "Provide a shared integration point for supported language-model services."],
  ["AI agents and orchestration", "Coordinate supported AI-assisted tasks within defined workflows."],
  ["Analytics and insights", "Connect data across domains to reporting and analytical use cases."],
];

export const FAQ: [string, string][] = [
  ["How are Products different from Solutions?", "Products describe the software capabilities and business workflows in the VeriDex portfolio. Solutions describe the services and expertise used to plan, implement, integrate, and modernize technology."],
  ["Do we need every product?", "Discuss your operational priorities and current technology with VeriDex. Product scope, dependencies, and the appropriate implementation approach need to be confirmed for your organization."],
  ["Can the products connect to existing systems?", "The architecture uses APIs, events, and integration services to support connected workflows. Specific systems, interfaces, mappings, and integration scope are confirmed during assessment."],
  ["Are all listed capabilities available today?", "Availability varies. Claims is presented as planned capability. Contact VeriDex for current product status and implementation scope."],
  ["How does AI fit into the portfolio?", "The architecture includes OCR and data extraction, an LLM gateway, and AI-agent capabilities. The appropriate use cases, human oversight, and implementation details are established for the relevant workflow."],
  ["Is the platform ACORD certified?", "The supplied architecture describes ACORD-aligned data exchange. Certification is not established by the available material."],
];

// ---- helpers for the domain explorer and module detail pages ----

export const moduleKey = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
export const moduleSlug = (name: string) => moduleKey(name).replace(/_/g, "-");

const IMG_ALT: Record<string, string> = {
  broker_portal: "A broker meeting with a client",
  quote_engine: "Two people working through figures on a laptop",
  crm: "A team gathered around a laptop",
  underwriting: "Forms, a calculator and coffee laid out for review",
  product_studio: "A team planning with sticky notes",
  rating: "A rising chart drawn on paper with a ruler",
  agency_and_policy_operations: "Colleagues working through notes at a long table",
  accounting_and_billing: "Calculating figures on a phone over paperwork",
  claims_management: "Two people reviewing a form together",
  legal_and_compliance: "Signing a contract with a fountain pen",
};

// Motion scenes (public/vx) used in place of photos.
const DOMAIN_SCENE: Record<string, string> = { distribution: "ecosystem", policy: "product", billing: "data", claims: "transform", legal: "security" };
const MODULE_SCENE: Record<string, string> = {
  broker_portal: "ecosystem", quote_engine: "equation", crm: "commitment", underwriting: "ai", product_studio: "product",
  rating: "data", agency_and_policy_operations: "phases", accounting_and_billing: "cloud", claims_management: "transform", legal_and_compliance: "security",
};
export const domainScene = (id: string) => DOMAIN_SCENE[id] ?? "ecosystem";
export const moduleScene = (name: string) => MODULE_SCENE[moduleKey(name)] ?? "ecosystem";
export const moduleAlt = (name: string) => IMG_ALT[moduleKey(name)] ?? "";

// Domains with a purchasable package in the Buy Now flow.
export const BUYABLE = ["distribution", "policy", "billing", "legal"];
export const buyHref = (domainId: string) => `/buy-now?product=${domainId}`;

export type FlatModule = Module & { slug: string; domain: Domain; index: number; total: number };

export const MODULES: FlatModule[] = DOMAINS.flatMap((d) =>
  d.modules.map((m, i) => ({ ...m, slug: moduleSlug(m.name), domain: d, index: i, total: d.modules.length })),
);

export const findModule = (slug: string) => MODULES.find((m) => m.slug === slug);
