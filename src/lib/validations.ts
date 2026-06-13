import { z } from "zod";
import { SERVICES } from "./constants";

export const inquirySchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name is too long"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .max(15, "Phone number is too long")
    .regex(/^[+]?[\d\s-]+$/, "Enter a valid phone number"),
  email: z.string().email("Enter a valid email address"),
  vehicleBrand: z.string().max(50).optional().or(z.literal("")),
  vehicleModel: z.string().max(100).optional().or(z.literal("")),
  serviceRequired: z.string().min(1, "Please select a service"),
  preferredDate: z.string().optional().or(z.literal("")),
  message: z.string().max(1000, "Message is too long").optional().or(z.literal("")),
});

export type InquiryFormData = z.infer<typeof inquirySchema>;

export const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  "General Inquiry",
] as const;

export const blogSchema = z.object({
  title: z.string().min(5).max(200),
  slug: z.string().min(3).max(200).regex(/^[a-z0-9-]+$/, "Slug must be lowercase with hyphens"),
  excerpt: z.string().min(20).max(500),
  content: z.string().min(50),
  category: z.string().min(1),
  metaTitle: z.string().max(200).optional(),
  metaDesc: z.string().max(300).optional(),
  published: z.boolean().default(true),
});

export type BlogFormData = z.infer<typeof blogSchema>;

export const testimonialSchema = z.object({
  name: z.string().min(2).max(100),
  rating: z.coerce.number().min(1).max(5),
  review: z.string().min(10).max(1000),
  vehicle: z.string().max(100).optional(),
  isActive: z.boolean().default(true),
});

export type TestimonialFormData = z.infer<typeof testimonialSchema>;

export const gallerySchema = z.object({
  src: z.string().url("Enter a valid image URL"),
  alt: z.string().min(5).max(200),
  category: z.string().min(1).max(50),
  isActive: z.boolean().default(true),
});

export type GalleryFormData = z.infer<typeof gallerySchema>;
