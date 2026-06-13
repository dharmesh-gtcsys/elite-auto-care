"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  blogSchema,
  gallerySchema,
  testimonialSchema,
  type BlogFormData,
  type GalleryFormData,
  type TestimonialFormData,
} from "@/lib/validations";

type ActionResult = { success: boolean; error?: string; id?: string };

function verifySecret(secret: string): boolean {
  return secret === process.env.ADMIN_SECRET;
}

export async function adminLogout() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_secret");
  redirect("/admin");
}

export async function createBlog(data: BlogFormData, adminSecret: string): Promise<ActionResult> {
  if (!verifySecret(adminSecret)) return { success: false, error: "Unauthorized" };

  const parsed = blogSchema.safeParse(data);
  if (!parsed.success) return { success: false, error: "Invalid blog data" };

  try {
    const blog = await prisma.blog.create({ data: parsed.data });
    revalidatePath("/admin/blogs");
    return { success: true, id: blog.id };
  } catch {
    return { success: false, error: "Failed to create blog. Slug may already exist." };
  }
}

export async function updateBlog(
  id: string,
  data: BlogFormData,
  adminSecret: string,
): Promise<ActionResult> {
  if (!verifySecret(adminSecret)) return { success: false, error: "Unauthorized" };

  const parsed = blogSchema.safeParse(data);
  if (!parsed.success) return { success: false, error: "Invalid blog data" };

  try {
    await prisma.blog.update({ where: { id }, data: parsed.data });
    revalidatePath("/admin/blogs");
    return { success: true, id };
  } catch {
    return { success: false, error: "Failed to update blog" };
  }
}

export async function deleteBlog(id: string, adminSecret: string): Promise<ActionResult> {
  if (!verifySecret(adminSecret)) return { success: false, error: "Unauthorized" };

  try {
    await prisma.blog.delete({ where: { id } });
    revalidatePath("/admin/blogs");
    return { success: true, id };
  } catch {
    return { success: false, error: "Failed to delete blog" };
  }
}

export async function createTestimonial(
  data: TestimonialFormData,
  adminSecret: string,
): Promise<ActionResult> {
  if (!verifySecret(adminSecret)) return { success: false, error: "Unauthorized" };

  const parsed = testimonialSchema.safeParse(data);
  if (!parsed.success) return { success: false, error: "Invalid testimonial data" };

  try {
    const count = await prisma.testimonial.count();
    const testimonial = await prisma.testimonial.create({
      data: { ...parsed.data, sortOrder: count },
    });
    revalidatePath("/admin/testimonials");
    return { success: true, id: testimonial.id };
  } catch {
    return { success: false, error: "Failed to create testimonial" };
  }
}

export async function updateTestimonial(
  id: string,
  data: TestimonialFormData,
  adminSecret: string,
): Promise<ActionResult> {
  if (!verifySecret(adminSecret)) return { success: false, error: "Unauthorized" };

  const parsed = testimonialSchema.safeParse(data);
  if (!parsed.success) return { success: false, error: "Invalid testimonial data" };

  try {
    await prisma.testimonial.update({ where: { id }, data: parsed.data });
    revalidatePath("/admin/testimonials");
    return { success: true, id };
  } catch {
    return { success: false, error: "Failed to update testimonial" };
  }
}

export async function deleteTestimonial(
  id: string,
  adminSecret: string,
): Promise<ActionResult> {
  if (!verifySecret(adminSecret)) return { success: false, error: "Unauthorized" };

  try {
    await prisma.testimonial.delete({ where: { id } });
    revalidatePath("/admin/testimonials");
    return { success: true, id };
  } catch {
    return { success: false, error: "Failed to delete testimonial" };
  }
}

export async function createGalleryItem(
  data: GalleryFormData,
  adminSecret: string,
): Promise<ActionResult> {
  if (!verifySecret(adminSecret)) return { success: false, error: "Unauthorized" };

  const parsed = gallerySchema.safeParse(data);
  if (!parsed.success) return { success: false, error: "Invalid gallery data" };

  try {
    const count = await prisma.gallery.count();
    const item = await prisma.gallery.create({
      data: { ...parsed.data, sortOrder: count },
    });
    revalidatePath("/admin/gallery");
    return { success: true, id: item.id };
  } catch {
    return { success: false, error: "Failed to create gallery item" };
  }
}

export async function updateGalleryItem(
  id: string,
  data: GalleryFormData,
  adminSecret: string,
): Promise<ActionResult> {
  if (!verifySecret(adminSecret)) return { success: false, error: "Unauthorized" };

  const parsed = gallerySchema.safeParse(data);
  if (!parsed.success) return { success: false, error: "Invalid gallery data" };

  try {
    await prisma.gallery.update({ where: { id }, data: parsed.data });
    revalidatePath("/admin/gallery");
    return { success: true, id };
  } catch {
    return { success: false, error: "Failed to update gallery item" };
  }
}

export async function deleteGalleryItem(
  id: string,
  adminSecret: string,
): Promise<ActionResult> {
  if (!verifySecret(adminSecret)) return { success: false, error: "Unauthorized" };

  try {
    await prisma.gallery.delete({ where: { id } });
    revalidatePath("/admin/gallery");
    return { success: true, id };
  } catch {
    return { success: false, error: "Failed to delete gallery item" };
  }
}
