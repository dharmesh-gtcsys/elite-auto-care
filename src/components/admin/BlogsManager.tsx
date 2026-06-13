"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { createBlog, deleteBlog } from "@/app/actions/admin";
import { BLOG_CATEGORIES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Blog = {
  id: string;
  slug: string;
  title: string;
  category: string;
  published: boolean;
  publishedAt: Date;
};

export function BlogsManager({ blogs, adminSecret }: { blogs: Blog[]; adminSecret: string }) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState<string>(BLOG_CATEGORIES[0]);

  function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = await createBlog(
        {
          title: String(form.get("title")),
          slug: String(form.get("slug")),
          excerpt: String(form.get("excerpt")),
          content: String(form.get("content")),
          category,
          metaTitle: String(form.get("metaTitle") || ""),
          metaDesc: String(form.get("metaDesc") || ""),
          published: form.get("published") === "on",
        },
        adminSecret,
      );

      if (!result.success) {
        setError(result.error ?? "Failed to create blog");
        return;
      }

      e.currentTarget.reset();
      window.location.reload();
    });
  }

  function handleDelete(id: string) {
    if (!confirm("Delete this blog post?")) return;
    startTransition(async () => {
      await deleteBlog(id, adminSecret);
      window.location.reload();
    });
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleCreate} className="rounded-xl border border-elite-silver/30 p-6 space-y-4">
        <h2 className="font-serif text-xl font-bold text-elite-navy">Add Blog Post</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="slug">Slug</Label>
            <Input id="slug" name="slug" placeholder="my-blog-post" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                {BLOG_CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="metaTitle">Meta Title</Label>
            <Input id="metaTitle" name="metaTitle" />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="excerpt">Excerpt</Label>
          <Textarea id="excerpt" name="excerpt" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="content">Content (Markdown)</Label>
          <Textarea id="content" name="content" rows={6} required />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="published" defaultChecked />
          Published
        </label>
        {error && <p className="text-sm text-elite-red">{error}</p>}
        <Button type="submit" disabled={isPending}>
          Create Post
        </Button>
      </form>

      <div className="overflow-x-auto rounded-xl border border-elite-silver/30">
        <table className="w-full text-left text-sm">
          <thead className="bg-elite-silver/10">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogs.map((blog) => (
              <tr key={blog.id} className="border-t border-elite-silver/20">
                <td className="px-4 py-3">
                  <div className="font-medium">{blog.title}</div>
                  <div className="text-xs text-elite-silver-dark">/{blog.slug}</div>
                </td>
                <td className="px-4 py-3">{blog.category}</td>
                <td className="px-4 py-3">{blog.published ? "Published" : "Draft"}</td>
                <td className="px-4 py-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(blog.id)}
                    disabled={isPending}
                  >
                    <Trash2 className="h-4 w-4 text-elite-red" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
