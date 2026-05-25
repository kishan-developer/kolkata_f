"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { Card, PageHeader } from "../../components/Card";

interface Q {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  pageOrigin?: string;
  source?: string;
  status: "new" | "in_progress" | "resolved";
  assignedName?: string;
  notes: Array<{ _id: string; byName?: string; text: string; at: string }>;
  timeline: Array<{ _id: string; status?: string; byName?: string; at: string }>;
  createdAt: string;
}

export default function QueryDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [data, setData] = useState<Q | null>(null);
  const [note, setNote] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const r = await fetch(`/api/admin/queries/${id}`);
    const d = await r.json();
    if (d.ok) setData(d.data);
  };

  useEffect(() => {
    load();
  }, [id]);

  const update = async (body: Record<string, unknown>) => {
    setSaving(true);
    await fetch(`/api/admin/queries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    await load();
    setSaving(false);
  };

  if (!data) return <div className="text-zinc-500">Loading...</div>;

  return (
    <div className="space-y-6">
      <PageHeader
        title={data.name}
        description={data.email}
        action={<Link href="/admin/queries" className="text-sm text-zinc-500 hover:text-black">← Back</Link>}
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="text-xs uppercase tracking-wider text-zinc-500 mb-2">Message</div>
            <p className="whitespace-pre-wrap text-sm leading-relaxed">{data.message}</p>
          </Card>

          <Card>
            <div className="font-bold mb-3">Internal Notes</div>
            {data.notes?.length === 0 && <div className="text-sm text-zinc-500">No notes yet.</div>}
            <div className="space-y-3">
              {data.notes?.map((n) => (
                <div key={n._id} className="border-l-2 border-zinc-200 pl-3">
                  <div className="text-xs text-zinc-500">{n.byName} · {new Date(n.at).toLocaleString()}</div>
                  <div className="text-sm">{n.text}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add a note..."
                className="flex-1 border border-zinc-200 rounded-lg px-3 py-2 text-sm"
              />
              <button
                disabled={!note || saving}
                onClick={async () => { await update({ addNote: note }); setNote(""); }}
                className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold disabled:opacity-50"
              >
                Add
              </button>
            </div>
          </Card>

          <Card>
            <div className="font-bold mb-3">Timeline</div>
            <div className="space-y-2">
              {data.timeline?.map((t) => (
                <div key={t._id} className="flex items-center gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-black" />
                  <span className="font-medium capitalize">{t.status?.replace("_", " ")}</span>
                  <span className="text-zinc-500">by {t.byName || "system"}</span>
                  <span className="text-zinc-400 ml-auto text-xs">{new Date(t.at).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <div className="font-bold mb-3">Details</div>
            <dl className="text-sm space-y-2">
              <div className="flex justify-between"><dt className="text-zinc-500">Phone</dt><dd>{data.phone || "—"}</dd></div>
              <div className="flex justify-between"><dt className="text-zinc-500">Page</dt><dd className="truncate max-w-[160px]">{data.pageOrigin || "—"}</dd></div>
              <div className="flex justify-between"><dt className="text-zinc-500">Source</dt><dd>{data.source || "—"}</dd></div>
              <div className="flex justify-between"><dt className="text-zinc-500">Received</dt><dd>{new Date(data.createdAt).toLocaleString()}</dd></div>
            </dl>
          </Card>

          <Card>
            <div className="font-bold mb-3">Status</div>
            <select
              value={data.status}
              onChange={(e) => update({ status: e.target.value })}
              className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm"
            >
              <option value="new">New</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </Card>

          <Card>
            <div className="font-bold mb-3">Assign</div>
            <input
              value={assignTo}
              onChange={(e) => setAssignTo(e.target.value)}
              placeholder="Assignee name"
              className="w-full border border-zinc-200 rounded-lg px-3 py-2 text-sm mb-2"
              defaultValue={data.assignedName || ""}
            />
            <button
              onClick={() => update({ assignedName: assignTo })}
              className="w-full bg-black text-white py-2 rounded-lg text-sm font-bold"
            >
              Save
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
}
