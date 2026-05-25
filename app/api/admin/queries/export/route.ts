import { NextRequest } from "next/server";
import Papa from "papaparse";
import { connectDB } from "@/lib/db";
import { Query } from "@/models/Query";

export async function GET(_req: NextRequest) {
  await connectDB();
  const items = await Query.find({}).sort({ createdAt: -1 }).lean();
  const rows = items.map((q: any) => ({
    id: String(q._id),
    name: q.name,
    email: q.email,
    phone: q.phone || "",
    message: q.message,
    pageOrigin: q.pageOrigin || "",
    source: q.source || "",
    status: q.status,
    assignedTo: q.assignedName || "",
    createdAt: q.createdAt?.toISOString?.() || "",
  }));
  const csv = Papa.unparse(rows);
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="queries-${Date.now()}.csv"`,
    },
  });
}
