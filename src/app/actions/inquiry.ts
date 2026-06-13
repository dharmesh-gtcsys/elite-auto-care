"use server";

import { revalidatePath } from "next/cache";
import { sendConfirmationEmail, sendInquiryEmail } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import { inquirySchema, type InquiryFormData } from "@/lib/validations";

export type InquiryActionResult = {
  success: boolean;
  error?: string;
  id?: string;
};

export async function submitInquiry(data: InquiryFormData): Promise<InquiryActionResult> {
  const parsed = inquirySchema.safeParse(data);

  if (!parsed.success) {
    return { success: false, error: "Invalid form data. Please check your inputs." };
  }

  const validData = parsed.data;

  try {
    const inquiry = await prisma.inquiry.create({
      data: {
        fullName: validData.fullName,
        phone: validData.phone,
        email: validData.email,
        vehicleBrand: validData.vehicleBrand || null,
        vehicleModel: validData.vehicleModel || null,
        serviceRequired: validData.serviceRequired,
        preferredDate: validData.preferredDate || null,
        message: validData.message || null,
      },
    });

    try {
      await sendInquiryEmail(validData);
      await sendConfirmationEmail(validData);
    } catch (emailError) {
      console.error("[inquiry] Email notification failed:", emailError);
    }

    revalidatePath("/admin/inquiries");

    return { success: true, id: inquiry.id };
  } catch (error) {
    console.error("[inquiry] Database error:", error);
    return {
      success: false,
      error: "Unable to submit inquiry right now. Please call us directly.",
    };
  }
}

export async function updateInquiryStatus(
  id: string,
  status: "NEW" | "CONTACTED" | "CONVERTED" | "CLOSED",
  adminSecret: string,
): Promise<InquiryActionResult> {
  if (adminSecret !== process.env.ADMIN_SECRET) {
    return { success: false, error: "Unauthorized" };
  }

  try {
    await prisma.inquiry.update({
      where: { id },
      data: { status },
    });

    revalidatePath("/admin/inquiries");
    return { success: true, id };
  } catch {
    return { success: false, error: "Failed to update inquiry status." };
  }
}
