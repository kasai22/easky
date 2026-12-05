import { z } from "zod";

/**
 * Enquiry schema — shared by the client form (React Hook Form) and the
 * server route so validation rules can never drift apart.
 */

export const serviceOptions = [
  { value: "web-design", label: "Web Design" },
  { value: "web-development", label: "Web Development" },
  { value: "complete-website", label: "Complete website project (design + development)" },
  { value: "redesign", label: "Website redesign" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const budgetOptions = [
  { value: "under-25k", label: "Under ₹25,000" },
  { value: "25k-50k", label: "₹25,000 – ₹50,000" },
  { value: "50k-1l", label: "₹50,000 – ₹1,00,000" },
  { value: "1l-2.5l", label: "₹1,00,000 – ₹2,50,000" },
  { value: "above-2.5l", label: "Above ₹2,50,000" },
  { value: "need-guidance", label: "Need guidance" },
] as const;

export const timelineOptions = [
  { value: "within-1-month", label: "Within 1 month" },
  { value: "1-3-months", label: "1–3 months" },
  { value: "3-6-months", label: "3–6 months" },
  { value: "flexible", label: "Flexible" },
  { value: "exploring", label: "Just exploring" },
] as const;

export const contactMethodOptions = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone call" },
  { value: "whatsapp", label: "WhatsApp" },
  { value: "video-call", label: "Video call" },
] as const;

export const sourceOptions = [
  { value: "referral", label: "Referral" },
  { value: "search", label: "Search engine" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "network", label: "Existing network" },
  { value: "other", label: "Other" },
] as const;

type Values<T extends ReadonlyArray<{ value: string }>> = T[number]["value"];
const values = <T extends ReadonlyArray<{ value: string }>>(options: T) =>
  options.map((o) => o.value) as unknown as [Values<T>, ...Values<T>[]];

const optionalEnum = <T extends ReadonlyArray<{ value: string }>>(options: T) =>
  z.union([z.enum(values(options)), z.literal("")]).optional();

function isValidWebAddress(raw: string): boolean {
  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const url = new URL(candidate);
    return url.hostname.includes(".") && !url.hostname.startsWith(".") && !url.hostname.endsWith(".");
  } catch {
    return false;
  }
}

export const enquirySchema = z.object({
  fullName: z
    .string({ error: "Please enter your full name." })
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Please keep your name under 100 characters."),
  company: z.string().trim().max(120, "Please keep this under 120 characters.").optional(),
  email: z.string({ error: "Please enter your work email." }).trim().min(1, "Please enter your work email.").pipe(z.email("Please enter a valid email address, e.g. name@company.com.")),
  phone: z
    .string()
    .trim()
    .max(25)
    .optional()
    .refine((v) => !v || /^[+()\d\s-]{7,25}$/.test(v), "Please enter a valid phone number, including country code if outside India."),
  website: z
    .string()
    .trim()
    .max(200)
    .optional()
    .refine((v) => !v || isValidWebAddress(v), "Please enter a valid web address, e.g. example.com."),
  service: z.enum(values(serviceOptions), { error: "Please choose the service you need." }),
  budget: optionalEnum(budgetOptions),
  timeline: optionalEnum(timelineOptions),
  description: z
    .string({ error: "Please describe your project in a few sentences." })
    .trim()
    .min(20, "Please tell us a little more — at least 20 characters.")
    .max(4000, "Please keep the description under 4,000 characters."),
  contactMethod: optionalEnum(contactMethodOptions),
  source: optionalEnum(sourceOptions),
  consent: z.boolean({ error: "Please confirm we may use these details to respond to your enquiry." }).refine((v) => v === true, "Please confirm we may use these details to respond to your enquiry."),
  /** Honeypot — must stay empty. Hidden from people, visible to naive bots. */
  companyWebsite: z.string().max(0).optional(),
  /** Timestamp (ms) when the form was rendered, for a minimum-time check. */
  startedAt: z.number().int().nonnegative().optional(),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;

export function labelFor<T extends ReadonlyArray<{ value: string; label: string }>>(
  options: T,
  value: string | undefined,
): string | undefined {
  if (!value) return undefined;
  return options.find((o) => o.value === value)?.label;
}
