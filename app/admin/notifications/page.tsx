"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, PageHeader } from "../components/Card";

interface N {
  _id: string;
  type: string;
  title?: string;
  message?: string;
  link?: string;
  read: boolean;
  createdAt: string;
}

export default function NotificationsPage() {
  const [items, setItems] = useState<N[]>([]);

  const load = async () => {
    const r = await fetch("/api/admin/notifications");
    const d = await r.json();
    if (d.ok) setItems(d.data.items);
  };
  useEffect(() => { load(); }, []);

  const markAll = async () => {
    await fetch("/api/admin/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ markAll: true }),
    });
    load();
  };

  const mark = async (id: string) => {
    await fetch("/api/admin/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    load();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        description={`${items.filter((i) => !i.read).length} unread`}
        action={<button onClick={markAll} className="text-sm font-bold underline">Mark all read</button>}
      />
      <div className="space-y-2">
        {items.length === 0 ? <Card><div className="text-zinc-500">No notifications.</div></Card> : items.map((n) => (
          <Card key={n._id} className={`${n.read ? "opacity-60" : ""}`}>
            <div className="flex items-start gap-3">
              <div className={`w-2 h-2 rounded-full mt-2 ${n.read ? "bg-zinc-300" : "bg-black"}`} />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <div className="font-bold">{n.title || n.type}</div>
                  <div className="text-xs text-zinc-500">{new Date(n.createdAt).toLocaleString()}</div>
                </div>
                <div className="text-sm text-zinc-700">{n.message}</div>
                {n.link && <Link href={n.link} className="text-xs font-bold underline mt-1 inline-block">View →</Link>}
              </div>
              {!n.read && (
                <button onClick={() => mark(n._id)} className="text-xs text-zinc-500 hover:text-black">Mark read</button>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
