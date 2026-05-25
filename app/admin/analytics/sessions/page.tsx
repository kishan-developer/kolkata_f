"use client";

import { useEffect, useState } from "react";
import { Card, PageHeader } from "../../components/Card";

interface Session {
  _id: string;
  sessionId: string;
  visitorId?: string;
  isNew?: boolean;
  startedAt: string;
  lastSeenAt: string;
  landingPath?: string;
  exitPath?: string;
  source?: string;
  device?: string;
  browser?: string;
  os?: string;
  country?: string;
  city?: string;
  pageViews?: number;
  durationMs?: number;
  converted?: boolean;
}

interface EventRow {
  _id: string;
  type: string;
  path?: string;
  target?: string;
  scrollDepth?: number;
  timeSpentMs?: number;
  at: string;
}

export default function SessionsPage() {
  const [items, setItems] = useState<Session[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [detail, setDetail] = useState<{ session: Session; events: EventRow[] } | null>(null);
  const [days, setDays] = useState(7);

  useEffect(() => {
    fetch(`/api/admin/analytics/sessions?days=${days}`)
      .then((r) => r.json())
      .then((d) => d.ok && setItems(d.data.items));
  }, [days]);

  useEffect(() => {
    if (!selected) { setDetail(null); return; }
    fetch(`/api/admin/analytics/sessions?sessionId=${selected}`)
      .then((r) => r.json())
      .then((d) => d.ok && setDetail(d.data));
  }, [selected]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Session Viewer"
        description={`${items.length} sessions in last ${days} days`}
        action={
          <select value={days} onChange={(e) => setDays(Number(e.target.value))} className="border border-zinc-200 rounded-lg px-3 py-2 text-sm">
            <option value={1}>Today</option>
            <option value={7}>7 days</option>
            <option value={30}>30 days</option>
          </select>
        }
      />

      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-1 p-0 overflow-auto max-h-[70vh]">
          {items.length === 0 ? <div className="p-4 text-sm text-zinc-500">No sessions yet.</div> : items.map((s) => (
            <button
              key={s._id}
              onClick={() => setSelected(s.sessionId)}
              className={`w-full text-left p-3 border-b border-zinc-100 hover:bg-zinc-50 ${selected === s.sessionId ? "bg-zinc-100" : ""}`}
            >
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>{new Date(s.startedAt).toLocaleString()}</span>
                <span className="font-bold">{s.pageViews || 0} views</span>
              </div>
              <div className="text-sm font-medium truncate">{s.landingPath || "/"}</div>
              <div className="text-xs text-zinc-500 flex gap-2 mt-1">
                <span>{s.source || "direct"}</span>·<span>{s.device || "desktop"}</span>·<span>{s.country || "—"}</span>
              </div>
            </button>
          ))}
        </Card>

        <Card className="lg:col-span-2">
          {!detail ? <div className="text-sm text-zinc-500">Select a session to inspect.</div> : (
            <>
              <div className="flex flex-wrap gap-3 mb-4 text-xs">
                <Pill label="Session" value={detail.session.sessionId.slice(0, 8) + "…"} />
                <Pill label="Started" value={new Date(detail.session.startedAt).toLocaleString()} />
                <Pill label="Device" value={detail.session.device || "—"} />
                <Pill label="Browser" value={detail.session.browser || "—"} />
                <Pill label="OS" value={detail.session.os || "—"} />
                <Pill label="Location" value={`${detail.session.city || ""} ${detail.session.country || ""}`.trim() || "—"} />
                <Pill label="Source" value={detail.session.source || "direct"} />
              </div>
              <div className="font-bold mb-2 text-sm">User journey ({detail.events.length} events)</div>
              <ol className="space-y-2">
                {detail.events.map((e) => (
                  <li key={e._id} className="flex items-start gap-3 text-sm">
                    <span className="w-20 text-xs text-zinc-500 shrink-0">{new Date(e.at).toLocaleTimeString()}</span>
                    <span className="px-2 py-0.5 rounded bg-zinc-100 text-xs font-bold shrink-0">{e.type}</span>
                    <span className="truncate">{e.path}{e.target ? ` · ${e.target}` : ""}{e.scrollDepth ? ` · ${e.scrollDepth}%` : ""}{e.timeSpentMs ? ` · ${Math.round(e.timeSpentMs / 1000)}s` : ""}</span>
                  </li>
                ))}
              </ol>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}

function Pill({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-zinc-100 rounded-lg px-3 py-1.5">
      <div className="text-[10px] uppercase tracking-wider text-zinc-500">{label}</div>
      <div className="font-medium">{value}</div>
    </div>
  );
}
