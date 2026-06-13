import { AdminNav } from "@/components/admin/AdminNav";
import { TestimonialsManager } from "@/components/admin/TestimonialsManager";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Admin — Testimonials",
  description: "Manage customer testimonials for Elite Auto Care.",
  path: "/admin/testimonials",
  noIndex: true,
});

export const dynamic = "force-dynamic";

export default async function AdminTestimonialsPage() {
  const adminSecret = await requireAdmin();
  const testimonials = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <AdminNav currentPath="/admin/testimonials" />
        <TestimonialsManager testimonials={testimonials} adminSecret={adminSecret} />
      </div>
    </section>
  );
}
