import Link from "next/link";
import { adminLogout } from "@/app/actions/admin";

const links = [
  { href: "/admin/inquiries", label: "Inquiries" },
  { href: "/admin/blogs", label: "Blogs" },
  { href: "/admin/testimonials", label: "Testimonials" },
  { href: "/admin/gallery", label: "Gallery" },
];

export function AdminNav({ currentPath }: { currentPath: string }) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-elite-silver/30 pb-6">
      <div>
        <h1 className="font-serif text-2xl font-bold text-elite-navy md:text-3xl">
          Admin Dashboard
        </h1>
        <p className="text-sm text-elite-silver-dark">Elite Auto Care</p>
      </div>
      <nav className="flex flex-wrap items-center gap-2">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
              currentPath === link.href
                ? "bg-elite-navy text-white"
                : "text-elite-navy hover:bg-elite-silver/20"
            }`}
          >
            {link.label}
          </Link>
        ))}
        <form action={adminLogout}>
          <button
            type="submit"
            className="rounded-lg px-3 py-2 text-sm font-medium text-elite-red hover:bg-red-50"
          >
            Logout
          </button>
        </form>
      </nav>
    </div>
  );
}
