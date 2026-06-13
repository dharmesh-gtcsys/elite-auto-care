"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { submitInquiry } from "@/app/actions/inquiry";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { inquirySchema, SERVICE_OPTIONS, type InquiryFormData } from "@/lib/validations";
import { getWhatsAppLink } from "@/lib/utils";

type InquiryFormProps = {
  variant?: "default" | "compact";
  defaultService?: string;
};

export function InquiryForm({ variant = "default", defaultService }: InquiryFormProps) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormData>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      vehicleBrand: "",
      vehicleModel: "",
      serviceRequired: defaultService ?? "",
      preferredDate: "",
      message: "",
    },
  });

  const serviceRequired = watch("serviceRequired");

  async function onSubmit(data: InquiryFormData) {
    setServerError(null);
    const result = await submitInquiry(data);

    if (!result.success) {
      setServerError(result.error ?? "Something went wrong. Please try again.");
      return;
    }

    const whatsappMessage = `Hi Elite Auto Care, I submitted an inquiry for ${data.serviceRequired}. My name is ${data.fullName}, phone: ${data.phone}.`;
    router.push(
      `/thank-you?whatsapp=${encodeURIComponent(getWhatsAppLink(whatsappMessage))}`,
    );
  }

  const isCompact = variant === "compact";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={isCompact ? "space-y-4" : "space-y-5"}
      id="inquiry"
    >
      <div className={isCompact ? "grid gap-4 sm:grid-cols-2" : "grid gap-5 sm:grid-cols-2"}>
        <div className="space-y-2">
          <Label htmlFor="fullName">Full Name *</Label>
          <Input id="fullName" placeholder="Your full name" {...register("fullName")} />
          {errors.fullName && (
            <p className="text-xs text-elite-red">{errors.fullName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number *</Label>
          <Input id="phone" type="tel" placeholder="+91 98765 43210" {...register("phone")} />
          {errors.phone && <p className="text-xs text-elite-red">{errors.phone.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input id="email" type="email" placeholder="you@email.com" {...register("email")} />
          {errors.email && <p className="text-xs text-elite-red">{errors.email.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="vehicleBrand">Vehicle Brand</Label>
          <Input id="vehicleBrand" placeholder="e.g. Honda, BMW, Mercedes" {...register("vehicleBrand")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="vehicleModel">Vehicle Model</Label>
          <Input id="vehicleModel" placeholder="e.g. City 2022" {...register("vehicleModel")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="preferredDate">Preferred Date</Label>
          <Input id="preferredDate" type="date" {...register("preferredDate")} />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="serviceRequired">Service Required *</Label>
        <Select
          value={serviceRequired}
          onValueChange={(value) =>
            setValue("serviceRequired", value, { shouldValidate: true })
          }
        >
          <SelectTrigger id="serviceRequired">
            <SelectValue placeholder="Select a service" />
          </SelectTrigger>
          <SelectContent>
            {SERVICE_OPTIONS.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.serviceRequired && (
          <p className="text-xs text-elite-red">{errors.serviceRequired.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          placeholder="Tell us about your car's issue or service needs..."
          {...register("message")}
        />
        {errors.message && <p className="text-xs text-elite-red">{errors.message.message}</p>}
      </div>

      {serverError && (
        <p className="rounded-md bg-red-50 px-4 py-3 text-sm text-elite-red">{serverError}</p>
      )}

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Inquiry
          </>
        )}
      </Button>
    </form>
  );
}
