import "server-only";
import { getPrisma } from "@/lib/db/prisma";
import type { Attribution } from "@/lib/validations/attribution";
import type { ContactFormValues } from "@/lib/validations/contact";

export type NewLead = Omit<ContactFormValues, "company_website"> & Attribution;

export async function insertLead(values: NewLead): Promise<{ id: string }> {
  const prisma = getPrisma();
  const lead = await prisma.lead.create({
    data: {
      name: values.name,
      businessName: values.businessName,
      phone: values.phone,
      email: values.email,
      businessType: values.businessType,
      message: values.message,
      source: values.source,
      landingPage: values.landingPage,
    },
    select: { id: true },
  });

  return lead;
}

export async function markLeadNotified(leadId: string): Promise<void> {
  try {
    const prisma = getPrisma();
    await prisma.lead.update({
      where: { id: leadId },
      data: { notified: true },
    });
  } catch (error) {
    console.error("Failed to mark lead as notified", leadId, error);
  }
}
