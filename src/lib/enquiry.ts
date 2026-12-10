import { z } from "zod";

export const requirements = ["Construction", "Property Purchase", "Property Selling"] as const;
export type Requirement = (typeof requirements)[number];

/** Returns digits with country code (e.g. +917000635926), or null if not a usable number. */
export function normalisePhone(input: string): string | null {
  const trimmed = input.trim();
  if (!/^\+?[\d\s().-]+$/.test(trimmed)) return null;
  let digits = trimmed.replace(/\D/g, "");
  // Other countries need an explicit + prefix.
  if (trimmed.startsWith("+") && !digits.startsWith("91")) {
    return digits.length >= 8 && digits.length <= 15 ? `+${digits}` : null;
  }
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  return /^[6-9]\d{9}$/.test(digits) ? `+91${digits}` : null;
}

/** Used in the browser and on the server, so both apply the same rules. */
export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(80, "Keep your name under 80 characters.")
    .regex(/^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u, "Use letters only in your name."),
  phone: z
    .string()
    .max(25, "Enter a valid phone number.")
    .refine((value) => normalisePhone(value) !== null, "Enter a 10-digit mobile number, or add your country code."),
  requirement: z.enum(requirements, "Choose what you are looking for."),
});

export const enquiryRequestSchema = enquirySchema.extend({
  /** Honeypot: people never see this field, bots fill it in. */
  website: z.string().max(200).default(""),
  /** Milliseconds between the form loading and being submitted. */
  elapsed: z.number().nonnegative(),
  /** Identifies this enquiry, so retries never send two emails. */
  submissionId: z.uuid(),
});

export type EnquiryField = keyof z.infer<typeof enquirySchema>;
