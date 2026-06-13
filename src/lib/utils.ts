import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPhoneLink(phone: string) {
  return `tel:${phone.replace(/\s/g, "")}`;
}

export function getWhatsAppLink(message?: string) {
  const number = process.env.NEXT_PUBLIC_WHATSAPP ?? "919265875300";
  const text = message
    ? `&text=${encodeURIComponent(message)}`
    : "";
  return `https://wa.me/${number}${text ? `?${text.slice(1)}` : ""}`;
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}
