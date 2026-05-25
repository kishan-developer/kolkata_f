import { NextRequest } from "next/server";
import { serviceStore } from "@/lib/in-memory-store";
import { ok, fail } from "@/lib/api";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const category = searchParams.get("category");
  const status = searchParams.get("status");
  const search = searchParams.get("q");
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const limit = Math.min(100, Number(searchParams.get("limit") || 20));

  let items = serviceStore.getAll();
  
  if (category && category !== "all") {
    items = items.filter((s) => s.category === category);
  }
  if (status && status !== "all") {
    items = items.filter((s) => s.status === status);
  }
  if (search) {
    const q = search.toLowerCase();
    items = items.filter((s) =>
      s.title.toLowerCase().includes(q) ||
      s.slug.toLowerCase().includes(q) ||
      s.category?.toLowerCase().includes(q)
    );
  }
  
  const total = items.length;
  const paginatedItems = items.slice((page - 1) * limit, page * limit);
  
  // Calculate stats
  const allServices = serviceStore.getAll();
  const stats = {
    total: allServices.length,
    active: allServices.filter((s) => s.status === "active").length,
    inactive: allServices.filter((s) => s.status === "inactive").length,
    mostViewed: allServices.reduce((max, s) => (s.clicks || 0) > (max.clicks || 0) ? s : max, allServices[0]),
    recentlyUpdated: [...allServices].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())[0],
  };
  
  return ok({ items: paginatedItems, total, page, limit, stats });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  if (!body.title) return fail("Title required");
  const s = serviceStore.create(body);
  return ok(s);
}

export async function PUT(req: NextRequest) {
  const { items } = await req.json();
  if (!Array.isArray(items)) return fail("Invalid payload");
  items.forEach(({ id, order }: { id: string; order: number }) => {
    const s = serviceStore.getById(id);
    if (s) serviceStore.update(id, { order });
  });
  return ok({ ok: true });
}
