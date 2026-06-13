import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";
import { BLOG_CATEGORIES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SITE_CONFIG } from "@/lib/constants";
import { JsonLd, breadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Car Care Blog — Tips, Guides & Maintenance Advice",
  description:
    "Expert car maintenance tips, repair guides, wheel alignment advice, AC care, and detailing tips from Elite Auto Care — Iskon, Ahmedabad's premium car garage.",
  path: "/blog",
  keywords: [
    "car maintenance tips",
    "car repair guide ahmedabad",
    "wheel alignment tips",
    "car ac maintenance",
    "car detailing tips",
  ],
});

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: SITE_CONFIG.url },
          { name: "Blog", url: `${SITE_CONFIG.url}/blog` },
        ])}
      />

      <section className="bg-elite-navy py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="default" className="mb-4">
            Blog
          </Badge>
          <h1 className="mb-4 font-serif text-4xl font-bold text-white md:text-5xl">
            Car Care <span className="text-elite-red">Blog</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/70">
            Expert tips on car maintenance, repair, wheel alignment, AC care, and detailing
            from Iskon, Ahmedabad&apos;s premium auto specialists.
          </p>
        </div>
      </section>

      <section className="border-b border-elite-silver/20 py-8">
        <div className="container mx-auto flex flex-wrap justify-center gap-2 px-4">
          <Link
            href="/blog"
            className="rounded-full bg-elite-red px-4 py-2 text-sm font-medium text-white"
          >
            All Posts
          </Link>
          {BLOG_CATEGORIES.map((category) => (
            <Link
              key={category}
              href={`/blog/category/${encodeURIComponent(category.toLowerCase().replace(/\s+/g, "-"))}`}
              className="rounded-full bg-elite-silver/10 px-4 py-2 text-sm font-medium text-elite-navy transition-colors hover:bg-elite-silver/20"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <Card key={post.slug} className="flex flex-col">
                <CardHeader>
                  <Badge variant="silver" className="mb-2 w-fit">
                    {post.category}
                  </Badge>
                  <CardTitle className="line-clamp-2 text-xl">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="transition-colors hover:text-elite-red"
                    >
                      {post.title}
                    </Link>
                  </CardTitle>
                  <CardDescription className="line-clamp-3">
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto flex items-center justify-between">
                  <span className="flex items-center gap-1 text-xs text-elite-silver-dark">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="flex items-center gap-1 text-sm font-semibold text-elite-red hover:underline"
                  >
                    Read More <ArrowRight className="h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
