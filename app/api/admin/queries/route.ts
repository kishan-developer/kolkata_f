import { NextRequest } from "next/server";
import { queryStore } from "@/lib/in-memory-store";
import { ok, fail } from "@/lib/api";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const status = searchParams.get("status");
  const priority = searchParams.get("priority");
  const category = searchParams.get("category");
  const source = searchParams.get("source");
  const assigned = searchParams.get("assigned");
  const search = searchParams.get("q");
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const limit = Math.min(100, Number(searchParams.get("limit") || 20));

  let items = queryStore.getAll({
    status: status || undefined,
    priority: priority || undefined,
    category: category || undefined,
    source: source || undefined,
    assigned: assigned || undefined,
    q: search || undefined,
  });
  const total = items.length;
  const paginatedItems = items.slice((page - 1) * limit, page * limit);
  
  // Calculate stats
  const allQueries = queryStore.getAll();
  const stats = {
    total: allQueries.length,
    newToday: allQueries.filter((q) => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return q.status === "new" && new Date(q.createdAt) >= today;
    }).length,
    inProgress: allQueries.filter((q) => q.status === "in_progress").length,
    resolved: allQueries.filter((q) => q.status === "resolved").length,
    highPriority: allQueries.filter((q) => q.priority === "high").length,
  };
  
  return ok({ items: paginatedItems, total, page, limit, stats });
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  if (!id) return fail("Missing id");
  queryStore.delete(id);
  return ok({ deleted: true });
}
