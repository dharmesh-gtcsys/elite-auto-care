"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { createTestimonial, deleteTestimonial } from "@/app/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Testimonial = {
  id: string;
  name: string;
  rating: number;
  review: string;
  vehicle: string | null;
  isActive: boolean;
};

export function TestimonialsManager({
  testimonials,
  adminSecret,
}: {
  testimonials: Testimonial[];
  adminSecret: string;
}) {
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = await createTestimonial(
        {
          name: String(form.get("name")),
          rating: Number(form.get("rating")),
          review: String(form.get("review")),
          vehicle: String(form.get("vehicle") || ""),
          isActive: true,
        },
        adminSecret,
      );

      if (!result.success) {
        setError(result.error ?? "Failed to create testimonial");
        return;
      }

      e.currentTarget.reset();
      window.location.reload();
    });
  }

  function handleDelete(id: string) {
    if (!confirm("Delete this testimonial?")) return;
    startTransition(async () => {
      await deleteTestimonial(id, adminSecret);
      window.location.reload();
    });
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleCreate} className="rounded-xl border border-elite-silver/30 p-6 space-y-4">
        <h2 className="font-serif text-xl font-bold text-elite-navy">Add Testimonial</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Customer Name</Label>
            <Input id="name" name="name" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="vehicle">Vehicle</Label>
            <Input id="vehicle" name="vehicle" placeholder="BMW 5 Series" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="rating">Rating (1-5)</Label>
            <Input id="rating" name="rating" type="number" min={1} max={5} defaultValue={5} required />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="review">Review</Label>
          <Textarea id="review" name="review" required />
        </div>
        {error && <p className="text-sm text-elite-red">{error}</p>}
        <Button type="submit" disabled={isPending}>
          Add Testimonial
        </Button>
      </form>

      <div className="grid gap-4 md:grid-cols-2">
        {testimonials.map((t) => (
          <div key={t.id} className="rounded-xl border border-elite-silver/30 p-4">
            <div className="mb-2 flex items-start justify-between">
              <div>
                <p className="font-bold text-elite-navy">{t.name}</p>
                <p className="text-xs text-elite-silver-dark">{t.vehicle ?? "—"}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => handleDelete(t.id)} disabled={isPending}>
                <Trash2 className="h-4 w-4 text-elite-red" />
              </Button>
            </div>
            <p className="text-sm text-elite-silver-dark">{t.review}</p>
            <p className="mt-2 text-xs text-elite-red">{"★".repeat(t.rating)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
