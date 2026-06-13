import { AdminNav } from "@/components/admin/AdminNav";
import { InquiriesTable } from "@/components/admin/InquiriesTable";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Admin — Inquiries",
  description: "Manage customer inquiries for Elite Auto Care.",
  path: "/admin/inquiries",
  noIndex: true,
});

export const dynamic = "force-dynamic";

export default async function AdminInquiriesPage() {
  const adminSecret = await requireAdmin();

  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <AdminNav currentPath="/admin/inquiries" />
        <h2 className="mb-6 font-serif text-2xl font-bold text-elite-navy">Customer Inquiries</h2>
        <InquiriesTable inquiries={inquiries} adminSecret={adminSecret} />
      </div>
    </section>
  );
}
