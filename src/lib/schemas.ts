import { z } from "zod";

const text = (max = 200) => z.string().trim().max(max);
const req = (label: string, max = 200) => text(max).min(1, `${label} is required`);
const opt = (max = 200) => text(max).optional().transform((v) => v || undefined);
const phone = z.string().trim().max(40).refine((v) => !v || (/^\+?[\d\s().-]{7,40}$/.test(v) && v.replace(/\D/g, "").length >= 7), "Enter a valid phone number").optional().transform((v) => v || undefined);
const email = z.string().trim().toLowerCase().max(254).email("Enter a valid email address");

export const contactSchema = z.object({
  firstName: req("First name", 80), lastName: req("Last name", 80), email,
  phone, company: req("Company"), jobTitle: req("Job title"),
  orgType: req("Organization type"), interest: req("Area of interest"),
  projectStage: opt(), timeline: opt(), challenge: opt(4000), contactVia: opt(), heardFrom: opt(),
});

export const demoSchema = z.object({
  kind: z.enum(["sandbox", "guided"]),
  product: req("Product"), firstName: req("First name", 80), lastName: req("Last name", 80), email,
  phone, orgName: req("Organization name"), orgType: req("Organization type"),
  teamSize: req("Team size"), modules: opt(), preferredAt: opt(40),
  agree: z.literal(true, { error: "Please accept the Terms and Privacy Policy" }),
}).refine((d) => d.kind !== "guided" || !!d.preferredAt, { path: ["preferredAt"], message: "Pick a preferred date & time" });

export const signupSchema = z.object({
  firstName: req("First name", 80), lastName: req("Last name", 80), email,
  phone, jobTitle: opt(), country: opt(),
  password: z.string().min(12, "At least 12 characters").max(200)
    .regex(/\d/, "Include a number").regex(/[^A-Za-z0-9]/, "Include a symbol"),
  agree: z.literal(true, { error: "Please accept the agreement" }),
});

const tier = z.enum(["bronze", "silver", "gold", "diamond"]);
export const orderSchema = z.object({
  billing: z.enum(["yearly", "monthly"]),
  seats: z.number().int().min(1).max(100000),
  products: z.array(z.object({ product: z.enum(["Legal", "Broker", "Policy", "Claims"]), tier })).min(1).max(4),
  paymentMethod: z.enum(["card"]),
  organization: z.record(z.string(), z.string().max(300)),
  billingContact: z.record(z.string(), z.string().max(300)),
  totalPerPeriod: z.number().int().min(0),
});

export const verifySchema = z.object({ email, code: z.string().trim().regex(/^\d{6}$/, "Enter the 6-digit code") });
export const resendSchema = z.object({ email });
export const loginSchema = z.object({ email, password: z.string().min(1, "Password is required").max(200) });
export const adminLoginSchema = z.object({ password: z.string().min(1).max(200) });
