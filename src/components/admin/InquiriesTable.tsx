"use client";

import { useTransition } from "react";
import { Download, RefreshCw } from "lucide-react";
import { updateInquiryStatus } from "@/app/actions/inquiry";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Inquiry = {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  vehicleBrand: string | null;
  vehicleModel: string | null;
  serviceRequired: string;
  preferredDate: string | null;
  message: string | null;
  status: "NEW" | "CONTACTED" | "CONVERTED" | "CLOSED";
  createdAt: Date;
};

const statusColors: Record<string, "default" | "secondary" | "outline" | "silver"> = {
  NEW: "default",
  CONTACTED: "secondary",
  CONVERTED: "silver",
  CLOSED: "outline",
};

export function InquiriesTable({
  inquiries,
  adminSecret,
}: {
  inquiries: Inquiry[];
  adminSecret: string;
}) {
  const [isPending, startTransition] = useTransition();

  function handleStatusChange(id: string, status: Inquiry["status"]) {
    startTransition(async () => {
      await updateInquiryStatus(id, status, adminSecret);
    });
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-elite-silver-dark">
          {inquiries.length} total inquiries
        </p>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" asChild>
            <a href="/api/admin/inquiries/export">
              <Download className="h-4 w-4" />
              Export CSV
            </a>
          </Button>
          <Button variant="ghost" size="sm" onClick={() => window.location.reload()}>
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-elite-silver/30">
        <table className="w-full text-left text-sm">
          <thead className="bg-elite-silver/10">
            <tr>
              <th className="px-4 py-3 font-semibold">Date</th>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Phone</th>
              <th className="px-4 py-3 font-semibold">Service</th>
              <th className="px-4 py-3 font-semibold">Vehicle</th>
              <th className="px-4 py-3 font-semibold">Date Pref.</th>
              <th className="px-4 py-3 font-semibold">Message</th>
              <th className="px-4 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {inquiries.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-8 text-center text-elite-silver-dark">
                  No inquiries yet.
                </td>
              </tr>
            ) : (
              inquiries.map((inquiry) => (
                <tr key={inquiry.id} className="border-t border-elite-silver/20">
                  <td className="px-4 py-3 whitespace-nowrap">
                    {new Date(inquiry.createdAt).toLocaleDateString("en-IN")}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-medium">{inquiry.fullName}</div>
                    <div className="text-xs text-elite-silver-dark">{inquiry.email}</div>
                  </td>
                  <td className="px-4 py-3">{inquiry.phone}</td>
                  <td className="px-4 py-3">{inquiry.serviceRequired}</td>
                  <td className="px-4 py-3">
                    {[inquiry.vehicleBrand, inquiry.vehicleModel].filter(Boolean).join(" ") || "—"}
                  </td>
                  <td className="px-4 py-3">{inquiry.preferredDate ?? "—"}</td>
                  <td className="max-w-xs truncate px-4 py-3">{inquiry.message ?? "—"}</td>
                  <td className="px-4 py-3">
                    <Select
                      value={inquiry.status}
                      onValueChange={(value) =>
                        handleStatusChange(inquiry.id, value as Inquiry["status"])
                      }
                      disabled={isPending}
                    >
                      <SelectTrigger className="w-36">
                        <SelectValue>
                          <Badge variant={statusColors[inquiry.status]}>
                            {inquiry.status}
                          </Badge>
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {(["NEW", "CONTACTED", "CONVERTED", "CLOSED"] as const).map(
                          (status) => (
                            <SelectItem key={status} value={status}>
                              {status}
                            </SelectItem>
                          ),
                        )}
                      </SelectContent>
                    </Select>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
