"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Card, PageHeader, StatCard } from "../components/Card";

interface Service {
  _id: string;
  title: string;
  slug: string;
  category?: string;
  icon?: string;
  shortDesc?: string;
  longDesc?: string;
  gallery?: string[];
  status: "active" | "inactive";
  order: number;
  clicks?: number;
  price?: number;
  tags?: string[];
  seo?: { metaTitle?: string; metaDescription?: string; keywords?: string };
  createdAt: string;
  updatedAt: string;
}

interface ServiceStats {
  total: number;
  active: number;
  inactive: number;
  mostViewed: Service | null;
  recentlyUpdated: Service | null;
}

const STATUS_COLORS: Record<string, string> = {
  active: "bg-emerald-100 text-emerald-700",
  inactive: "bg-zinc-200 text-zinc-700",
};

export default function ServicesPage() {
  const [items, setItems] = useState<Service[]>([]);
  const [total, setTotal] = useState(0);
  const [stats, setStats] = useState<ServiceStats | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showFilters, setShowFilters] = useState(false);
  
  // Filters
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (status !== "all") params.set("status", status);
    if (q) params.set("q", q);
    params.set("page", String(page));
    params.set("limit", "20");
    
    const r = await fetch(`/api/admin/services?${params}`);
    const d = await r.json();
    if (d.ok) {
      setItems(d.data.items);
      setTotal(d.data.total);
      setStats(d.data.stats);
    }
    setLoading(false);
  }, [category, status, q, page]);

  useEffect(() => {
    load();
  }, [load]);

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === items.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(items.map((i) => i._id)));
    }
  };

  const bulkUpdateStatus = async (newStatus: string) => {
    for (const id of selectedIds) {
      await fetch(`/api/admin/services/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
    }
    setSelectedIds(new Set());
    load();
  };

  const bulkDelete = async () => {
    if (!confirm(`Delete ${selectedIds.size} services?`)) return;
    for (const id of selectedIds) {
      await fetch(`/api/admin/services/${id}`, { method: "DELETE" });
    }
    setSelectedIds(new Set());
    load();
  };

  const toggleStatus = async (s: Service) => {
    await fetch(`/api/admin/services/${s._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: s.status === "active" ? "inactive" : "active" }),
    });
    load();
  };

  const move = async (idx: number, dir: -1 | 1) => {
    const next = [...items];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setItems(next);
    await fetch("/api/admin/services", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: next.map((s, i) => ({ id: s._id, order: i })) }),
    });
  };

  return (
    <div className="space-y-6 text-black">
      <PageHeader
        title="Services"
        description={`${total} total services`}
        action={
          <div className="flex gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="bg-zinc-100 text-black px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-200"
            >
              Filters {showFilters ? "▼" : "▶"}
            </button>
            <Link href="/admin/services/new" className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-800">
              + New Service
            </Link>
          </div>
        }
      />

      {/* Service Statistics Summary */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <StatCard label="Total Services" value={stats.total} />
          <StatCard label="Active Services" value={stats.active} />
          <StatCard label="Inactive" value={stats.inactive} />
          <StatCard label="Most Viewed" value={stats.mostViewed?.clicks || 0} hint={stats.mostViewed?.title} />
          <StatCard label="Recently Updated" value="—" hint={stats.recentlyUpdated?.title} />
        </div>
      )}

      {/* Filter Panel */}
      {showFilters && (
        <Card>
          <div className="font-bold mb-3">Filters</div>
          <div className="grid md:grid-cols-3 gap-3">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search name, slug, category..."
              className="border border-zinc-200 rounded-lg px-3 py-2 text-sm"
            />
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="Category"
              className="border border-zinc-200 rounded-lg px-3 py-2 text-sm"
            />
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="border border-zinc-200 rounded-lg px-3 py-2 text-sm">
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
          <div className="mt-3">
            <button onClick={() => { setCategory("all"); setStatus("all"); setQ(""); }} className="text-sm text-zinc-500 hover:text-black">
              Clear Filters
            </button>
          </div>
        </Card>
      )}

      {/* Bulk Actions */}
      {selectedIds.size > 0 && (
        <Card className="bg-amber-50 border-amber-200">
          <div className="flex items-center justify-between">
            <span className="font-bold">{selectedIds.size} selected</span>
            <div className="flex gap-2">
              <select onChange={(e) => bulkUpdateStatus(e.target.value)} className="border border-zinc-200 rounded px-3 py-2 text-sm">
                <option value="">Change Status...</option>
                <option value="active">Activate</option>
                <option value="inactive">Deactivate</option>
              </select>
              <button onClick={bulkDelete} className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-700">
                Delete
              </button>
            </div>
          </div>
        </Card>
      )}

      {/* Services Table */}
      <Card className="p-0 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase text-zinc-500 border-b border-zinc-200 bg-zinc-50">
              <th className="px-4 py-3 w-10">
                <input type="checkbox" checked={selectedIds.size === items.length && items.length > 0} onChange={toggleSelectAll} />
              </th>
              <th className="px-4 py-3 w-20">Order</th>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Icon</th>
              <th className="px-4 py-3">Service Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Views</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Last Updated</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={11} className="px-4 py-6 text-center text-zinc-500">Loading...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={11} className="px-4 py-6 text-center text-zinc-500">No services found.</td></tr>
            ) : (
              items.map((s, i) => (
                <tr key={s._id} className="border-b border-zinc-100 hover:bg-zinc-50">
                  <td className="px-4 py-3">
                    <input type="checkbox" checked={selectedIds.has(s._id)} onChange={() => toggleSelect(s._id)} />
                  </td>
                  <td className="px-4 py-2">
                    <div className="flex gap-1">
                      <button onClick={() => move(i, -1)} className="px-1.5 py-0.5 border rounded text-xs">↑</button>
                      <button onClick={() => move(i, 1)} className="px-1.5 py-0.5 border rounded text-xs">↓</button>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-zinc-500">#{s._id}</td>
                  <td className="px-4 py-3 text-2xl">{s.icon || "📦"}</td>
                  <td className="px-4 py-3 font-medium">{s.title}</td>
                  <td className="px-4 py-3 text-zinc-500">{s.category || "—"}</td>
                  <td className="px-4 py-3 text-zinc-500">{s.price ? `₹${s.price}` : "—"}</td>
                  <td className="px-4 py-3 text-zinc-500">{s.clicks || 0}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => toggleStatus(s)} className={`px-2 py-1 rounded-full text-xs font-bold ${STATUS_COLORS[s.status]}`}>
                      {s.status}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-zinc-500">{new Date(s.updatedAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <Link href={`/admin/services/${s._id}`} className="text-sm font-bold underline">Edit</Link>
                    <button onClick={() => { if (confirm("Delete?")) { fetch(`/api/admin/services/${s._id}`, { method: "DELETE" }); load(); } }} className="text-sm text-red-600">Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
        
        {/* Pagination */}
        {total > 20 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-zinc-200">
            <span className="text-sm text-zinc-500">
              Showing {(page - 1) * 20 + 1} to {Math.min(page * 20, total)} of {total}
            </span>
            <div className="flex gap-2">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="px-3 py-1 border border-zinc-200 rounded text-sm disabled:opacity-50 hover:bg-zinc-50"
              >
                Previous
              </button>
              <button
                onClick={() => setPage(Math.ceil(total / 20))}
                disabled={page >= Math.ceil(total / 20)}
                className="px-3 py-1 border border-zinc-200 rounded text-sm disabled:opacity-50 hover:bg-zinc-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
