import { NextResponse } from "next/server";
import { getAdminSecret } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const secret = await getAdminSecret();
  if (!secret) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  const headers = [
    "ID",
    "Full Name",
    "Phone",
    "Email",
    "Vehicle Brand",
    "Vehicle Model",
    "Service Required",
    "Preferred Date",
    "Message",
    "Status",
    "Created At",
  ];

  const rows = inquiries.map((inquiry) =>
    [
      inquiry.id,
      inquiry.fullName,
      inquiry.phone,
      inquiry.email,
      inquiry.vehicleBrand ?? "",
      inquiry.vehicleModel ?? "",
      inquiry.serviceRequired,
      inquiry.preferredDate ?? "",
      (inquiry.message ?? "").replace(/"/g, '""'),
      inquiry.status,
      inquiry.createdAt.toISOString(),
    ]
      .map((field) => `"${field}"`)
      .join(","),
  );

  const csv = [headers.join(","), ...rows].join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": `attachment; filename="inquiries-${new Date().toISOString().split("T")[0]}.csv"`,
    },
  });
}
