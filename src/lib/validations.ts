import { z } from "zod";

export const BUDGET_CURRENCY_VALUES = ["PKR", "AED", "USD"] as const;

export const honeypotField = z.string().max(200).optional();

const phoneField = z
  .string()
  .trim()
  .min(7, "Please enter a valid phone or WhatsApp number.")
  .max(40, "Phone number is too long.")
  .regex(/^[+\d\s().-]+$/, "Use digits and standard phone symbols only.");

export const heroProposalSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters).").max(120),
  email: z.string().trim().email("Please enter a valid work email address.").max(180),
  phone: phoneField,
  service: z.string().trim().min(1, "Please select a service.").max(120),
  message: z.string().trim().max(1000, "Message must be under 1,000 characters.").optional(),
  website: honeypotField,
});

export type HeroProposalValues = z.infer<typeof heroProposalSchema>;

export const fullProposalSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid work email address.").max(180),
  countryCode: z.string().trim().min(1, "Select code").max(12),
  phone: phoneField,
  location: z.string().trim().min(2, "Please enter your city and country.").max(140),
  service: z.string().trim().min(1, "Please select a service.").max(120),
  currency: z.enum(BUDGET_CURRENCY_VALUES),
  budgetAmount: z.number().min(1),
  goals: z.string().trim().max(1500, "Goals must be under 1,500 characters.").optional(),
  website: honeypotField,
});

export type FullProposalValues = z.infer<typeof fullProposalSchema>;

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  phone: phoneField,
  city: z.string().trim().max(140, "City is too long.").optional(),
  service: z.string().trim().min(1, "Please select a topic or service.").max(120),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least a few words about your inquiry.")
    .max(1500, "Message must be under 1,500 characters."),
  website: honeypotField,
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const proposalApiSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").max(120),
  email: z.string().trim().email("Valid email address is required.").max(180),
  phone: phoneField,
  city: z.string().trim().max(140).optional(),
  service: z.string().trim().min(1, "Please select a service.").max(120),
  budget: z.string().trim().max(80).optional(),
  currency: z.enum(BUDGET_CURRENCY_VALUES).default("USD"),
  message: z.string().trim().max(1500).optional(),
  source: z.enum(["hero", "final-cta", "get-proposal", "contact", "website"]).default("website"),
  website: honeypotField,
});

export type ProposalApiPayload = z.infer<typeof proposalApiSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(180),
  website: honeypotField,
});

export type NewsletterValues = z.infer<typeof newsletterSchema>;
