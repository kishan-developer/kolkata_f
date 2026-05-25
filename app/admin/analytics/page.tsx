"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, PageHeader } from "../components/Card";

interface PageRow {
  path: string;
  views: number;
  unique: number;
  avgTimeMs: number;
  bounceRate: number;
  conversions: number;
}

export default function AnalyticsPage() {
  const [items, setItems] = useState<PageRow[]>([]);
  const [days, setDays] = useState(30);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/admin/analytics/pages?days=${days}`)
      .then((r) => r.json())
      .then((d) => d.ok && setItems(d.data.items))
      .finally(() => setLoading(false));
  }, [days]);

  const top = [...items].sort((a, b) => b.views - a.views).slice(0, 10);
  const topConv = [...items].sort((a, b) => b.conversions - a.conversions).slice(0, 10);
  const under = [...items].filter((i) => i.views > 5).sort((a, b) => b.bounceRate - a.bounceRate).slice(0, 10);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Page Analytics"
        description={`${items.length} pages tracked`}
        action={
          <div className="flex items-center gap-3">
            <select value={days} onChange={(e) => setDays(Number(e.target.value))} className="border border-zinc-200 rounded-lg px-3 py-2 text-sm">
              <option value={7}>Last 7 days</option>
              <option value={30}>Last 30 days</option>
              <option value={90}>Last 90 days</option>
            </select>
            <Link href="/admin/analytics/sessions" className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold">Session Viewer →</Link>
          </div>
        }
      />

      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <div className="font-bold mb-3">Top Pages by Traffic</div>
          <Table rows={top} metricLabel="Views" metric="views" />
        </Card>
        <Card>
          <div className="font-bold mb-3">Top Pages by Conversion</div>
          <Table rows={topConv} metricLabel="Conversions" metric="conversions" />
        </Card>
      </div>

      <Card>
        <div className="font-bold mb-3">Under-performing Pages (high bounce)</div>
        <Table rows={under} metricLabel="Bounce" metric="bounceRate" formatter={(v) => `${Math.round(v * 100)}%`} />
      </Card>

      <Card className="p-0 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase text-zinc-500 border-b border-zinc-200 bg-zinc-50">
              <th className="px-4 py-3">Path</th>
              <th className="px-4 py-3 text-right">Views</th>
              <th className="px-4 py-3 text-right">Unique</th>
              <th className="px-4 py-3 text-right">Avg Time</th>
              <th className="px-4 py-3 text-right">Bounce</th>
              <th className="px-4 py-3 text-right">Conversions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? <tr><td colSpan={6} className="px-4 py-6 text-center text-zinc-500">Loading...</td></tr>
              : items.length === 0 ? <tr><td colSpan={6} className="px-4 py-6 text-center text-zinc-500">No page-view data yet. Tracker SDK collects this.</td></tr>
              : items.map((p) => (
                <tr key={p.path} className="border-b border-zinc-100 hover:bg-zinc-50">
                  <td className="px-4 py-3 truncate max-w-xs">{p.path || "/"}</td>
                  <td className="px-4 py-3 text-right font-bold">{p.views}</td>
                  <td className="px-4 py-3 text-right">{p.unique}</td>
                  <td className="px-4 py-3 text-right">{Math.round(p.avgTimeMs / 1000)}s</td>
                  <td className="px-4 py-3 text-right">{Math.round(p.bounceRate * 100)}%</td>
                  <td className="px-4 py-3 text-right">{p.conversions}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function Table({ rows, metric, metricLabel, formatter }: { rows: PageRow[]; metric: keyof PageRow; metricLabel: string; formatter?: (v: number) => string }) {
  if (!rows.length) return <div className="text-sm text-zinc-500">No data.</div>;
  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left text-xs uppercase text-zinc-500 border-b border-zinc-100">
          <th className="py-2">Path</th>
          <th className="py-2 text-right">{metricLabel}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.path} className="border-b border-zinc-50">
            <td className="py-2 truncate max-w-xs">{r.path || "/"}</td>
            <td className="py-2 text-right font-bold">
              {formatter ? formatter(r[metric] as number) : String(r[metric])}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
