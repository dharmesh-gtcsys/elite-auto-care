import { AdminNav } from "@/components/admin/AdminNav";
import { BlogsManager } from "@/components/admin/BlogsManager";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Admin — Blogs",
  description: "Manage blog posts for Elite Auto Care.",
  path: "/admin/blogs",
  noIndex: true,
});

export const dynamic = "force-dynamic";

export default async function AdminBlogsPage() {
  const adminSecret = await requireAdmin();
  const blogs = await prisma.blog.findMany({ orderBy: { publishedAt: "desc" } });

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <AdminNav currentPath="/admin/blogs" />
        <BlogsManager blogs={blogs} adminSecret={adminSecret} />
      </div>
    </section>
  );
}
