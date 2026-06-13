import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock } from "lucide-react";
import { BLOG_POSTS } from "@/data/blogs";
import { BLOG_CATEGORIES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SITE_CONFIG } from "@/lib/constants";
import { JsonLd, breadcrumbSchema, buildMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ category: string }>;
};

function slugToCategory(slug: string) {
  return BLOG_CATEGORIES.find(
    (cat) => cat.toLowerCase().replace(/\s+/g, "-") === slug,
  );
}

export async function generateStaticParams() {
  return BLOG_CATEGORIES.map((category) => ({
    category: category.toLowerCase().replace(/\s+/g, "-"),
  }));
}

export async function generateMetadata({ params }: Props) {
  const { category: categorySlug } = await params;
  const category = slugToCategory(categorySlug);
  if (!category) return {};

  return buildMetadata({
    title: `${category} — Car Care Blog`,
    description: `Read expert ${category.toLowerCase()} articles from Elite Auto Care, Iskon, Ahmedabad's premium car garage.`,
    path: `/blog/category/${categorySlug}`,
  });
}

export default async function BlogCategoryPage({ params }: Props) {
  const { category: categorySlug } = await params;
  const category = slugToCategory(categorySlug);

  if (!category) notFound();

  const posts = BLOG_POSTS.filter((post) => post.category === category);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: SITE_CONFIG.url },
          { name: "Blog", url: `${SITE_CONFIG.url}/blog` },
          {
            name: category,
            url: `${SITE_CONFIG.url}/blog/category/${categorySlug}`,
          },
        ])}
      />

      <section className="bg-elite-navy py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <Badge variant="default" className="mb-4">
            {category}
          </Badge>
          <h1 className="mb-4 font-serif text-4xl font-bold text-white md:text-5xl">
            {category}
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-white/70">
            Expert articles and guides from Elite Auto Care, Iskon, Ahmedabad.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Card key={post.slug}>
                <CardHeader>
                  <CardTitle className="line-clamp-2 text-xl">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-elite-red"
                    >
                      {post.title}
                    </Link>
                  </CardTitle>
                  <CardDescription className="line-clamp-3">
                    {post.excerpt}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                  <span className="flex items-center gap-1 text-xs text-elite-silver-dark">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="flex items-center gap-1 text-sm font-semibold text-elite-red"
                  >
                    Read <ArrowRight className="h-4 w-4" />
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
