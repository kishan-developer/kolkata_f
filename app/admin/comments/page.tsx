"use client";

import { useEffect, useState } from "react";
import { Card, PageHeader } from "../components/Card";

interface CommentItem {
  _id: string;
  blog?: { _id: string; title: string; slug: string };
  name?: string;
  email?: string;
  text?: string;
  status: "pending" | "approved" | "rejected" | "spam";
  createdAt: string;
}

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  approved: "bg-emerald-100 text-emerald-700",
  rejected: "bg-zinc-200 text-zinc-700",
  spam: "bg-red-100 text-red-700",
};

export default function CommentsPage() {
  const [items, setItems] = useState<CommentItem[]>([]);
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const r = await fetch(`/api/admin/comments?status=${status}`);
    const d = await r.json();
    if (d.ok) setItems(d.data.items);
    setLoading(false);
  };

  useEffect(() => { load(); }, [status]);

  const setStatusOf = async (id: string, newStatus: string) => {
    await fetch("/api/admin/comments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: newStatus }),
    });
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete comment?")) return;
    await fetch("/api/admin/comments", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    load();
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Comments" description="Moderate blog comments" />

      <Card>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="border border-zinc-200 rounded-lg px-3 py-2 text-sm">
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="spam">Spam</option>
        </select>
      </Card>

      <div className="space-y-3">
        {loading ? <div className="text-zinc-500">Loading...</div> : items.length === 0 ? <Card><div className="text-zinc-500">No comments.</div></Card> : items.map((c) => (
          <Card key={c._id}>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="font-bold">{c.name || "Anonymous"}</div>
                  <div className="text-xs text-zinc-500">{c.email}</div>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${STATUS_COLORS[c.status]}`}>{c.status}</span>
                  <div className="text-xs text-zinc-400 ml-auto">{new Date(c.createdAt).toLocaleString()}</div>
                </div>
                <p className="text-sm text-zinc-700 mb-2">{c.text}</p>
                <div className="text-xs text-zinc-500">On: {c.blog?.title || "—"}</div>
              </div>
              <div className="flex flex-col gap-1.5">
                <button onClick={() => setStatusOf(c._id, "approved")} className="bg-emerald-600 text-white px-3 py-1 rounded text-xs font-bold">Approve</button>
                <button onClick={() => setStatusOf(c._id, "rejected")} className="bg-zinc-200 px-3 py-1 rounded text-xs font-bold">Reject</button>
                <button onClick={() => setStatusOf(c._id, "spam")} className="bg-red-100 text-red-700 px-3 py-1 rounded text-xs font-bold">Spam</button>
                <button onClick={() => remove(c._id)} className="text-red-600 px-3 py-1 rounded text-xs">Delete</button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
