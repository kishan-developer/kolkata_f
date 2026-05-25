"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Card, PageHeader, StatCard } from "../components/Card";

interface Query {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  subject?: string;
  pageOrigin?: string;
  source?: "website" | "chat" | "landing_page" | "email" | "phone";
  category?: "service" | "general" | "technical" | "course" | "billing" | "other";
  status: "new" | "in_progress" | "resolved" | "on_hold";
  priority?: "low" | "medium" | "high";
  assignedTo?: string;
  assignedName?: string;
  notes?: Array<{ by?: string; byName?: string; text?: string; at?: string }>;
  timeline?: Array<{ status?: string; by?: string; byName?: string; at?: string; action?: string }>;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

interface QueryStats {
  total: number;
  newToday: number;
  inProgress: number;
  resolved: number;
  highPriority: number;
}

const STATUS_COLORS: Record<string, string> = {
  new: "bg-blue-100 text-blue-700",
  in_progress: "bg-amber-100 text-amber-700",
  resolved: "bg-emerald-100 text-emerald-700",
  on_hold: "bg-zinc-100 text-zinc-700",
};

const PRIORITY_COLORS: Record<string, string> = {
  low: "bg-zinc-100 text-zinc-600",
  medium: "bg-amber-100 text-amber-700",
  high: "bg-red-100 text-red-700",
};

export default function QueriesPage() {
  const [items, setItems] = useState<Query[]>([]);
  const [total, setTotal] = useState(0);
  const [stats, setStats] = useState<QueryStats | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [showFilters, setShowFilters] = useState(false);
  const [selectedQuery, setSelectedQuery] = useState<Query | null>(null);
  
  // Filters
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [category, setCategory] = useState("all");
  const [source, setSource] = useState("all");
  const [assigned, setAssigned] = useState("all");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (status !== "all") params.set("status", status);
    if (priority !== "all") params.set("priority", priority);
    if (category !== "all") params.set("category", category);
    if (source !== "all") params.set("source", source);
    if (assigned !== "all") params.set("assigned", assigned);
    if (q) params.set("q", q);
    params.set("page", String(page));
    params.set("limit", "20");
    
    const r = await fetch(`/api/admin/queries?${params}`);
    const d = await r.json();
    if (d.ok) {
      setItems(d.data.items);
      setTotal(d.data.total);
      setStats(d.data.stats);
    }
    setLoading(false);
  }, [status, priority, category, source, assigned, q, page]);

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
      await fetch(`/api/admin/queries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
    }
    setSelectedIds(new Set());
    load();
  };

  const bulkDelete = async () => {
    if (!confirm(`Delete ${selectedIds.size} queries?`)) return;
    for (const id of selectedIds) {
      await fetch(`/api/admin/queries/${id}`, { method: "DELETE" });
    }
    setSelectedIds(new Set());
    load();
  };

  const exportCSV = () => {
    const headers = ["ID", "Name", "Email", "Phone", "Subject", "Category", "Source", "Status", "Priority", "Assigned", "Date"];
    const rows = items.map((q) => [
      q._id,
      q.name,
      q.email,
      q.phone || "",
      q.subject || "",
      q.category || "",
      q.source || "",
      q.status,
      q.priority || "",
      q.assignedName || "",
      new Date(q.createdAt).toLocaleDateString(),
    ]);
    const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `queries-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
  };

  return (
    <div className="space-y-6 text-black">
      <PageHeader
        title="User Queries"
        description={`${total} total queries`}
        action={
          <div className="flex gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="bg-zinc-100 text-black px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-200"
            >
              Filters {showFilters ? "▼" : "▶"}
            </button>
            <button
              onClick={exportCSV}
              className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-800"
            >
              Export CSV
            </button>
          </div>
        }
      />

      {/* Query Statistics Summary */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <StatCard label="Total Queries" value={stats.total} />
          <StatCard label="New Today" value={stats.newToday} />
          <StatCard label="In Progress" value={stats.inProgress} />
          <StatCard label="Resolved" value={stats.resolved} />
          <StatCard label="High Priority" value={stats.highPriority} />
        </div>
      )}

      {/* Filter Panel */}
      {showFilters && (
        <Card>
          <div className="font-bold mb-3">Filters</div>
          <div className="grid md:grid-cols-5 gap-3">
            <select value={status} onChange={(e) => setStatus(e.target.value)} className="border border-zinc-200 rounded-lg px-3 py-2 text-sm">
              <option value="all">All Statuses</option>
              <option value="new">New</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="on_hold">On Hold</option>
            </select>
            <select value={priority} onChange={(e) => setPriority(e.target.value)} className="border border-zinc-200 rounded-lg px-3 py-2 text-sm">
              <option value="all">All Priorities</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="border border-zinc-200 rounded-lg px-3 py-2 text-sm">
              <option value="all">All Categories</option>
              <option value="service">Service</option>
              <option value="general">General</option>
              <option value="technical">Technical</option>
              <option value="course">Course</option>
              <option value="billing">Billing</option>
              <option value="other">Other</option>
            </select>
            <select value={source} onChange={(e) => setSource(e.target.value)} className="border border-zinc-200 rounded-lg px-3 py-2 text-sm">
              <option value="all">All Sources</option>
              <option value="website">Website</option>
              <option value="chat">Chat</option>
              <option value="landing_page">Landing Page</option>
              <option value="email">Email</option>
              <option value="phone">Phone</option>
            </select>
            <select value={assigned} onChange={(e) => setAssigned(e.target.value)} className="border border-zinc-200 rounded-lg px-3 py-2 text-sm">
              <option value="all">All</option>
              <option value="assigned">Assigned</option>
              <option value="unassigned">Unassigned</option>
            </select>
          </div>
          <div className="mt-3 flex gap-2">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search name, email, subject, message, or ID..."
              className="flex-1 border border-zinc-200 rounded-lg px-3 py-2 text-sm"
            />
            <button onClick={() => { setStatus("all"); setPriority("all"); setCategory("all"); setSource("all"); setAssigned("all"); setQ(""); }} className="text-sm text-zinc-500 hover:text-black">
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
                <option value="new">New</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="on_hold">On Hold</option>
              </select>
              <button onClick={bulkDelete} className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-700">
                Delete
              </button>
            </div>
          </div>
        </Card>
      )}

      {/* Query Table */}
      <Card className="p-0 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase text-zinc-500 border-b border-zinc-200 bg-zinc-50">
              <th className="px-4 py-3 w-10">
                <input type="checkbox" checked={selectedIds.size === items.length && items.length > 0} onChange={toggleSelectAll} />
              </th>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email / Phone</th>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Source</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Priority</th>
              <th className="px-4 py-3">Assigned</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={12} className="px-4 py-6 text-center text-zinc-500">Loading...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={12} className="px-4 py-6 text-center text-zinc-500">No queries found.</td></tr>
            ) : (
              items.map((i) => (
                <tr key={i._id} className="border-b border-zinc-100 hover:bg-zinc-50 cursor-pointer" onClick={() => setSelectedQuery(i)}>
                  <td className="px-4 py-3" onClick={(e) => { e.stopPropagation(); toggleSelect(i._id); }}>
                    <input type="checkbox" checked={selectedIds.has(i._id)} onChange={() => toggleSelect(i._id)} />
                  </td>
                  <td className="px-4 py-3 text-zinc-500">#{i._id}</td>
                  <td className="px-4 py-3 font-medium">{i.name}</td>
                  <td className="px-4 py-3 text-zinc-600">
                    <div>{i.email}</div>
                    {i.phone && <div className="text-xs text-zinc-500">{i.phone}</div>}
                  </td>
                  <td className="px-4 py-3 text-zinc-600 truncate max-w-[150px]">{i.subject || i.message.substring(0, 50) + "..."}</td>
                  <td className="px-4 py-3 text-zinc-500 capitalize">{i.category || "—"}</td>
                  <td className="px-4 py-3 text-zinc-500 capitalize">{i.source?.replace("_", " ") || "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${STATUS_COLORS[i.status]}`}>
                      {i.status.replace("_", " ")}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {i.priority && (
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${PRIORITY_COLORS[i.priority]}`}>
                        {i.priority}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-zinc-500">{i.assignedName || "—"}</td>
                  <td className="px-4 py-3 text-zinc-500">{new Date(i.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-right">
                    <Link href={`/admin/queries/${i._id}`} onClick={(e) => e.stopPropagation()} className="text-sm font-bold underline">View</Link>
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

      {/* Query Detail Slide Panel */}
      {selectedQuery && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end" onClick={() => setSelectedQuery(null)}>
          <div className="w-full max-w-2xl bg-white h-full overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-black">Query #{selectedQuery._id}</h2>
                <button onClick={() => setSelectedQuery(null)} className="text-zinc-500 hover:text-black text-2xl">&times;</button>
              </div>

              {/* User Information */}
              <Card>
                <div className="font-bold mb-3">User Information</div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-zinc-500 uppercase">Name</div>
                    <div className="font-medium">{selectedQuery.name}</div>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 uppercase">Email</div>
                    <div>{selectedQuery.email}</div>
                  </div>
                  {selectedQuery.phone && (
                    <div>
                      <div className="text-xs text-zinc-500 uppercase">Phone</div>
                      <div>{selectedQuery.phone}</div>
                    </div>
                  )}
                  <div>
                    <div className="text-xs text-zinc-500 uppercase">Date</div>
                    <div>{new Date(selectedQuery.createdAt).toLocaleString()}</div>
                  </div>
                </div>
              </Card>

              {/* Query Details */}
              <Card>
                <div className="font-bold mb-3">Query Details</div>
                {selectedQuery.subject && (
                  <div className="mb-3">
                    <div className="text-xs text-zinc-500 uppercase">Subject</div>
                    <div className="font-medium">{selectedQuery.subject}</div>
                  </div>
                )}
                <div className="mb-3">
                  <div className="text-xs text-zinc-500 uppercase">Message</div>
                  <div className="whitespace-pre-wrap">{selectedQuery.message}</div>
                </div>
                <div className="grid md:grid-cols-3 gap-4 mt-4 pt-4 border-t border-zinc-200">
                  <div>
                    <div className="text-xs text-zinc-500 uppercase">Category</div>
                    <div className="capitalize">{selectedQuery.category || "—"}</div>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 uppercase">Source</div>
                    <div className="capitalize">{selectedQuery.source?.replace("_", " ") || "—"}</div>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 uppercase">Page Origin</div>
                    <div className="truncate">{selectedQuery.pageOrigin || "—"}</div>
                  </div>
                </div>
              </Card>

              {/* Status & Priority */}
              <Card>
                <div className="font-bold mb-3">Status & Priority</div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-zinc-500 uppercase mb-1">Status</div>
                    <select
                      value={selectedQuery.status}
                      onChange={async (e) => {
                        await fetch(`/api/admin/queries/${selectedQuery._id}`, {
                          method: "PATCH",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ status: e.target.value }),
                        });
                        load();
                        setSelectedQuery({ ...selectedQuery, status: e.target.value as any });
                      }}
                      className="w-full border border-zinc-200 rounded-lg px-3 py-2"
                    >
                      <option value="new">New</option>
                      <option value="in_progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                      <option value="on_hold">On Hold</option>
                    </select>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 uppercase mb-1">Priority</div>
                    <select
                      value={selectedQuery.priority || "medium"}
                      onChange={async (e) => {
                        await fetch(`/api/admin/queries/${selectedQuery._id}`, {
                          method: "PATCH",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ priority: e.target.value }),
                        });
                        load();
                        setSelectedQuery({ ...selectedQuery, priority: e.target.value as any });
                      }}
                      className="w-full border border-zinc-200 rounded-lg px-3 py-2"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>
              </Card>

              {/* Timeline */}
              {selectedQuery.timeline && selectedQuery.timeline.length > 0 && (
                <Card>
                  <div className="font-bold mb-3">Timeline</div>
                  <div className="space-y-2">
                    {selectedQuery.timeline.map((event, i) => (
                      <div key={i} className="flex gap-3 text-sm">
                        <div className="text-zinc-500 whitespace-nowrap">{new Date(event.at || "").toLocaleString()}</div>
                        <div>
                          {event.action && <span className="font-medium">{event.action}</span>}
                          {event.status && <span className="font-medium">Status changed to {event.status}</span>}
                          {event.byName && <span className="text-zinc-500"> by {event.byName}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {/* Notes */}
              {selectedQuery.notes && selectedQuery.notes.length > 0 && (
                <Card>
                  <div className="font-bold mb-3">Internal Notes</div>
                  <div className="space-y-2">
                    {selectedQuery.notes.map((note, i) => (
                      <div key={i} className="bg-zinc-50 p-3 rounded">
                        <div className="text-xs text-zinc-500 mb-1">
                          {note.byName} • {new Date(note.at || "").toLocaleString()}
                        </div>
                        <div>{note.text}</div>
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {/* Tags */}
              {selectedQuery.tags && selectedQuery.tags.length > 0 && (
                <Card>
                  <div className="font-bold mb-3">Tags</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedQuery.tags.map((tag, i) => (
                      <span key={i} className="bg-zinc-100 px-2 py-1 rounded text-sm">{tag}</span>
                    ))}
                  </div>
                </Card>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                <Link href={`/admin/queries/${selectedQuery._id}`} className="flex-1 bg-black text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-800 text-center">
                  Full Details
                </Link>
                <button
                  onClick={async () => {
                    await fetch(`/api/admin/queries/${selectedQuery._id}`, {
                      method: "PATCH",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({ status: "resolved" }),
                    });
                    load();
                    setSelectedQuery(null);
                  }}
                  className="flex-1 bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-emerald-700"
                >
                  Mark Resolved
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
