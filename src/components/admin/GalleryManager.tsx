"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import { createGalleryItem, deleteGalleryItem } from "@/app/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  category: string;
  isActive: boolean;
};

export function GalleryManager({
  items,
  adminSecret,
}: {
  items: GalleryItem[];
  adminSecret: string;
}) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = await createGalleryItem(
        {
          src: String(form.get("src")),
          alt: String(form.get("alt")),
          category: String(form.get("category")),
          isActive: true,
        },
        adminSecret,
      );

      if (!result.success) {
        setError(result.error ?? "Failed to add image");
        return;
      }

      e.currentTarget.reset();
      window.location.reload();
    });
  }

  function handleDelete(id: string) {
    if (!confirm("Delete this gallery image?")) return;
    startTransition(async () => {
      await deleteGalleryItem(id, adminSecret);
      window.location.reload();
    });
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleCreate} className="rounded-xl border border-elite-silver/30 p-6 space-y-4">
        <h2 className="font-serif text-xl font-bold text-elite-navy">Add Gallery Image</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="src">Image URL</Label>
            <Input id="src" name="src" type="url" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Input id="category" name="category" placeholder="Body & Paint" required />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="alt">Alt Text</Label>
          <Input id="alt" name="alt" required />
        </div>
        {error && <p className="text-sm text-elite-red">{error}</p>}
        <Button type="submit" disabled={isPending}>
          Add Image
        </Button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.id} className="overflow-hidden rounded-xl border border-elite-silver/30">
            <div className="relative aspect-video">
              <Image src={item.src} alt={item.alt} fill className="object-cover" sizes="400px" />
            </div>
            <div className="flex items-center justify-between p-3">
              <div>
                <p className="text-sm font-medium text-elite-navy">{item.category}</p>
                <p className="text-xs text-elite-silver-dark line-clamp-1">{item.alt}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => handleDelete(item.id)} disabled={isPending}>
                <Trash2 className="h-4 w-4 text-elite-red" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
