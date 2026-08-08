import { z } from "zod";

export const businessTypes = [
  "Retail / Shop",
  "Restaurant / Café",
  "Clinic / Healthcare",
  "Salon / Spa",
  "Real Estate",
  "Professional Services",
  "Other",
] as const;

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  businessName: z.string().trim().min(2, "Please enter your business name").max(150),
  phone: z
    .string()
    .trim()
    .regex(/^[+]?[0-9\s-]{10,15}$/, "Enter a valid phone number"),
  email: z.email("Enter a valid email address"),
  businessType: z.enum(businessTypes, { message: "Please select a business type" }),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more (at least 10 characters)")
    .max(1000, "Please keep your message under 1000 characters"),
  // Honeypot: real users never see or fill this in; bots often do. Deliberately
  // NOT restricted to an empty value here — the route handler decides what to do
  // with a filled honeypot (pretend success), rather than rejecting it at parse time.
  company_website: z.string().optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
