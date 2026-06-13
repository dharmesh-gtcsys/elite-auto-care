import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { BLOG_POSTS, getBlogBySlug } from "@/data/blogs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/constants";
import {
  JsonLd,
  articleSchema,
  breadcrumbSchema,
  buildMetadata,
} from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};

  return buildMetadata({
    title: post.metaTitle,
    description: post.metaDesc,
    path: `/blog/${post.slug}`,
    keywords: [post.category, "car tips ahmedabad", "elite auto care"],
  });
}

function renderContent(content: string) {
  return content
    .split("\n")
    .map((line, index) => {
      const trimmed = line.trim();
      if (!trimmed) return null;

      if (trimmed.startsWith("## ")) {
        return (
          <h2 key={index} id={trimmed.slice(3).toLowerCase().replace(/\s+/g, "-")}>
            {trimmed.slice(3)}
          </h2>
        );
      }
      if (trimmed.startsWith("### ")) {
        return <h3 key={index}>{trimmed.slice(4)}</h3>;
      }
      if (/^\d+\.\s/.test(trimmed)) {
        return <li key={index}>{trimmed.replace(/^\d+\.\s/, "")}</li>;
      }
      if (trimmed.startsWith("- ")) {
        return <li key={index}>{trimmed.slice(2)}</li>;
      }
      return <p key={index}>{trimmed}</p>;
    })
    .filter(Boolean);
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) notFound();

  const relatedPosts = BLOG_POSTS.filter(
    (p) => p.category === post.category && p.slug !== post.slug,
  ).slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: post.title,
            description: post.excerpt,
            slug: post.slug,
            publishedAt: post.publishedAt,
            category: post.category,
          }),
          breadcrumbSchema([
            { name: "Home", url: SITE_CONFIG.url },
            { name: "Blog", url: `${SITE_CONFIG.url}/blog` },
            { name: post.title, url: `${SITE_CONFIG.url}/blog/${post.slug}` },
          ]),
        ]}
      />

      <article className="py-16 md:py-24">
        <div className="container mx-auto max-w-3xl px-4">
          <Button variant="ghost" size="sm" className="mb-6" asChild>
            <Link href="/blog">
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>
          </Button>

          <Badge variant="silver" className="mb-4">
            {post.category}
          </Badge>

          <h1 className="mb-4 font-serif text-3xl font-bold text-elite-navy md:text-4xl lg:text-5xl">
            {post.title}
          </h1>

          <div className="mb-8 flex items-center gap-4 text-sm text-elite-silver-dark">
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
          </div>

          <p className="mb-8 text-lg leading-relaxed text-elite-silver-dark">{post.excerpt}</p>

          <div className="prose-blog">{renderContent(post.content)}</div>

          <div className="mt-12 rounded-xl bg-elite-navy p-8 text-center text-white">
            <h2 className="mb-2 font-serif text-2xl font-bold">
              Need Professional Help?
            </h2>
            <p className="mb-4 text-white/70">
              Book a service at Elite Auto Care — Iskon, Ahmedabad&apos;s premium car garage.
            </p>
            <Button asChild>
              <Link href="/contact#inquiry">Book Service Now</Link>
            </Button>
          </div>

          {relatedPosts.length > 0 && (
            <div className="mt-12">
              <h2 className="mb-6 font-serif text-2xl font-bold text-elite-navy">
                Related Articles
              </h2>
              <ul className="space-y-3">
                {relatedPosts.map((related) => (
                  <li key={related.slug}>
                    <Link
                      href={`/blog/${related.slug}`}
                      className="font-medium text-elite-red hover:underline"
                    >
                      {related.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>
    </>
  );
}
