import { AdminNav } from "@/components/admin/AdminNav";
import { GalleryManager } from "@/components/admin/GalleryManager";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Admin — Gallery",
  description: "Manage gallery images for Elite Auto Care.",
  path: "/admin/gallery",
  noIndex: true,
});

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  const adminSecret = await requireAdmin();
  const items = await prisma.gallery.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <AdminNav currentPath="/admin/gallery" />
        <GalleryManager items={items} adminSecret={adminSecret} />
      </div>
    </section>
  );
}
