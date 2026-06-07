import { z } from "zod";
import { SERVICE_OPTIONS } from "@/lib/content";

/**
 * Zod schemas — the single source of truth for form validation on both the
 * client (react-hook-form resolver) and the server (API route guards).
 * Keeping them isolated here satisfies SRP: UI never re-implements rules.
 */

const name = z
  .string()
  .trim()
  .min(2, "Must be at least 2 characters")
  .max(60, "Must be 60 characters or fewer");

const email = z
  .string()
  .trim()
  .min(1, "Email is required")
  .email("Enter a valid email address");

// Optional phone: allow empty, otherwise loosely validate.
const phone = z
  .string()
  .trim()
  .max(25, "Phone number is too long")
  .regex(/^[+()\d\s.-]*$/, "Enter a valid phone number")
  .optional()
  .or(z.literal(""));

const serviceOption = z
  .enum(SERVICE_OPTIONS, {
    errorMap: () => ({ message: "Please choose a type of service" }),
  })
  .optional();

/** Contact Us form (/api/contact). */
export const contactSchema = z.object({
  firstName: name,
  lastName: name,
  email,
  phone,
  service: serviceOption,
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters")
    .max(2000, "Message is too long"),
});
export type ContactInput = z.infer<typeof contactSchema>;

/** For Employers — "Request Talent" intake (/api/employers). */
export const requestTalentSchema = z.object({
  companyName: z
    .string()
    .trim()
    .min(2, "Company name is required")
    .max(120, "Company name is too long"),
  contactName: name,
  email,
  phone,
  industry: z.enum(
    ["Industrial", "Finance", "Retail", "Oil/Energy", "Other"],
    { errorMap: () => ({ message: "Select an industry" }) },
  ),
  serviceType: z.enum(
    ["Direct Placement", "Retainer Services", "Consultative Partnership"],
    { errorMap: () => ({ message: "Select a service type" }) },
  ),
  rolesNeeded: z
    .string()
    .trim()
    .min(5, "Tell us a bit about the roles you need")
    .max(2000, "Description is too long"),
});
export type RequestTalentInput = z.infer<typeof requestTalentSchema>;

/** For Job Seekers — multi-step "Submit Resume / Schedule Consultation". */
export const candidateSchema = z.object({
  // Step 1 — about you
  fullName: name,
  email,
  phone,
  // Step 2 — goals
  targetRole: z
    .string()
    .trim()
    .min(2, "Tell us the role you're targeting")
    .max(120, "Too long"),
  services: z
    .array(
      z.enum([
        "Resume Writing",
        "Career Coaching",
        "LinkedIn / Job Board Navigation",
      ]),
    )
    .min(1, "Select at least one service"),
  // Step 3 — scheduling
  consultationDate: z
    .string()
    .trim()
    .min(1, "Choose a preferred date"),
  resumeLink: z
    .string()
    .trim()
    .url("Enter a valid URL")
    .optional()
    .or(z.literal("")),
  notes: z.string().trim().max(1000, "Notes are too long").optional(),
});
export type CandidateInput = z.infer<typeof candidateSchema>;
