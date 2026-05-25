"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Card, PageHeader } from "../components/Card";

interface Blog {
  _id: string;
  title: string;
  slug: string;
  category?: string;
  tags?: string[];
  author?: string;
  status: "draft" | "published" | "scheduled";
  views?: number;
  publishAt?: string;
  updatedAt: string;
}

const STATUS_COLORS: Record<string, string> = {
  draft: "bg-zinc-100 text-zinc-700",
  published: "bg-emerald-100 text-emerald-700",
  scheduled: "bg-amber-100 text-amber-700",
};

export default function BlogsPage() {
  const router = useRouter();
  const [items, setItems] = useState<Blog[]>([]);
  const [status, setStatus] = useState("all");
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const p = new URLSearchParams();
    if (status !== "all") p.set("status", status);
    if (q) p.set("q", q);
    const r = await fetch(`/api/admin/blogs?${p}`);
    const d = await r.json();
    if (d.ok) setItems(d.data.items);
    setLoading(false);
  };

  useEffect(() => { load(); }, [status, q]);

  const createNew = async () => {
    const r = await fetch("/api/admin/blogs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Untitled draft", status: "draft" }),
    });
    const d = await r.json();
    if (d.ok) router.push(`/admin/blogs/${d.data._id}`);
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this blog?")) return;
    await fetch(`/api/admin/blogs/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="space-y-6 text-black">
      <PageHeader
        title="Blog Management"
        description={`${items.length} posts`}
        action={
          <button onClick={createNew} className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-800">
            + New Blog
          </button>
        }
      />

      <Card>
        <div className="flex gap-3">
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="border border-zinc-200 rounded-lg px-3 py-2 text-sm">
            <option value="all">All</option>
            <option value="draft">Drafts</option>
            <option value="published">Published</option>
            <option value="scheduled">Scheduled</option>
          </select>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search title..."
            className="flex-1 border border-zinc-200 rounded-lg px-3 py-2 text-sm"
          />
        </div>
      </Card>

      <Card className="p-0 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase text-zinc-500 border-b border-zinc-200 bg-zinc-50">
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Author</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Views</th>
              <th className="px-4 py-3">Updated</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={7} className="px-4 py-6 text-center text-zinc-500">Loading...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={7} className="px-4 py-6 text-center text-zinc-500">No blogs yet.</td></tr>
            ) : items.map((b) => (
              <tr key={b._id} className="border-b border-zinc-100 hover:bg-zinc-50">
                <td className="px-4 py-3 font-medium max-w-xs truncate">{b.title}</td>
                <td className="px-4 py-3 text-zinc-500">{b.category || "—"}</td>
                <td className="px-4 py-3 text-zinc-500">{b.author || "—"}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${STATUS_COLORS[b.status]}`}>{b.status}</span>
                </td>
                <td className="px-4 py-3 text-zinc-500">{b.views || 0}</td>
                <td className="px-4 py-3 text-zinc-500">{new Date(b.updatedAt).toLocaleDateString()}</td>
                <td className="px-4 py-3 text-right space-x-3">
                  <Link href={`/admin/blogs/${b._id}`} className="text-sm font-bold underline">Edit</Link>
                  <button onClick={() => remove(b._id)} className="text-sm text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
