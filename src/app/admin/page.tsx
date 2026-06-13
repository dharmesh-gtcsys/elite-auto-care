import { buildMetadata } from "@/lib/seo";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const metadata = buildMetadata({
  title: "Admin Login",
  description: "Elite Auto Care admin dashboard login.",
  path: "/admin",
  noIndex: true,
});

export default function AdminPage() {
  return (
    <section className="flex min-h-[60vh] items-center py-16">
      <div className="container mx-auto px-4">
        <AdminLoginForm />
      </div>
    </section>
  );
}
