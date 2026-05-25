"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
} from "recharts";
import { Card, StatCard, PageHeader } from "./components/Card";

interface Stats {
  visitors: { today: number; month: number; activeNow: number };
  queries: {
    total: number;
    new: number;
    today: number;
    week: number;
    month: number;
    recent: Array<{ _id: string; name: string; email: string; status: string; createdAt: string }>;
  };
  blogs: {
    total: number;
    published: number;
    draft: number;
    scheduled: number;
    topPosts: Array<{ _id: string; title: string; views: number }>;
  };
  services: {
    total: number;
    active: number;
    inactive: number;
    mostRequested: { _id: string; title: string; clicks: number } | null;
  };
  courses: {
    total: number;
    active: number;
    enrollments: number;
    mostViewed: { _id: string; name: string } | null;
  };
  users: {
    total: number;
    active: number;
  };
  notifications: {
    unread: number;
    alerts: string[];
  };
  topPages: { today: Array<{ _id: string; views: number }>; week: Array<{ _id: string; views: number }> };
  trafficSources: Array<{ _id: string; count: number }>;
  charts: {
    dailyVisitors: Array<{ _id: string; visitors: number }>;
    queryTrend: Array<{ _id: string; queries: number }>;
  };
  recentActivity: Array<{ action: string; time: string; by: string }>;
}

const SOURCE_COLORS: Record<string, string> = {
  direct: "#000",
  search: "#525252",
  social: "#a3a3a3",
  referral: "#d4d4d8",
};

const STATUS_COLORS: Record<string, string> = {
  new: "bg-blue-100 text-blue-700",
  in_progress: "bg-amber-100 text-amber-700",
  resolved: "bg-emerald-100 text-emerald-700",
};

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then((d) => d.ok && setStats(d.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-zinc-500">Loading...</div>;
  if (!stats) return <div className="text-zinc-500">No data yet.</div>;

  return (
    <div className="space-y-6 text-black">
      <PageHeader title="Dashboard" description="Real-time overview of your site and queries." />

      {/* Notifications & Alerts */}
      {stats.notifications.alerts.length > 0 && (
        <Card className="bg-amber-50 border-amber-200">
          <div className="font-bold text-amber-800 mb-2">Alerts</div>
          <ul className="text-sm text-amber-700 space-y-1">
            {stats.notifications.alerts.map((alert, i) => (
              <li key={i}>• {alert}</li>
            ))}
          </ul>
        </Card>
      )}

      {/* Header Summary Widgets (KPIs) */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard label="Total Users" value={stats.users.total} />
        <StatCard label="Visitors Today" value={stats.visitors.today} />
        <StatCard label="Active Sessions" value={stats.visitors.activeNow} hint="now" />
        <StatCard label="New Queries" value={stats.queries.today} hint="today" />
        <StatCard label="Pending Tasks" value={stats.blogs.draft} hint="draft blogs" />
        <StatCard label="Published Blogs" value={stats.blogs.published} />
        <StatCard label="Services" value={stats.services.total} />
        <StatCard label="Courses" value={stats.courses.total} />
        <StatCard label="Total Queries" value={stats.queries.total} />
        <StatCard label="New Queries" value={stats.queries.new} hint="unread" />
        <StatCard label="Enrollments" value={stats.courses.enrollments} />
        <StatCard label="Visitors Month" value={stats.visitors.month} />
      </div>

      {/* Quick Action Bar */}
      <Card>
        <div className="font-bold mb-3">Quick Actions</div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/blogs" className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-800">
            + Add Blog
          </Link>
          <Link href="/admin/services" className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-800">
            + Add Service
          </Link>
          <Link href="/admin/courses" className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-800">
            + Add Course
          </Link>
          <Link href="/admin/queries" className="bg-zinc-100 text-black px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-200">
            View All Queries
          </Link>
          <Link href="/admin/users" className="bg-zinc-100 text-black px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-200">
            Manage Users
          </Link>
          <Link href="/admin/settings" className="bg-zinc-100 text-black px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-200">
            Settings
          </Link>
        </div>
      </Card>

      {/* User Query Overview */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <div className="font-bold">User Query Overview</div>
          <Link href="/admin/queries" className="text-sm text-black font-bold underline">View All</Link>
        </div>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center p-3 bg-zinc-50 rounded-lg">
            <div className="text-2xl font-black">{stats.queries.today}</div>
            <div className="text-xs text-zinc-500 uppercase">Today</div>
          </div>
          <div className="text-center p-3 bg-zinc-50 rounded-lg">
            <div className="text-2xl font-black">{stats.queries.week}</div>
            <div className="text-xs text-zinc-500 uppercase">This Week</div>
          </div>
          <div className="text-center p-3 bg-zinc-50 rounded-lg">
            <div className="text-2xl font-black">{stats.queries.month}</div>
            <div className="text-xs text-zinc-500 uppercase">This Month</div>
          </div>
        </div>
        <div className="text-sm text-zinc-500">
          Status: <span className="text-black font-bold">{stats.queries.new} New</span>, {stats.queries.total - stats.queries.new} Other
        </div>
      </Card>

      {/* User Activity Tracking & Page Visitor Insights */}
      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <div className="font-bold mb-3">User Activity Tracking</div>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm">Active Users Now</span>
              <span className="font-bold">{stats.visitors.activeNow}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Total Users</span>
              <span className="font-bold">{stats.users.total}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Active Users</span>
              <span className="font-bold">{stats.users.active}</span>
            </div>
            <div className="pt-2 border-t border-zinc-200">
              <div className="text-xs text-zinc-500 mb-1">Device Split</div>
              <div className="flex gap-2">
                <div className="flex-1 bg-zinc-100 rounded h-2">
                  <div className="bg-black h-2 rounded" style={{ width: "65%" }}></div>
                </div>
                <span className="text-xs">65% Desktop</span>
              </div>
              <div className="flex gap-2 mt-1">
                <div className="flex-1 bg-zinc-100 rounded h-2">
                  <div className="bg-zinc-500 h-2 rounded" style={{ width: "35%" }}></div>
                </div>
                <span className="text-xs">35% Mobile</span>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="font-bold mb-3">Page Visitor Insights</div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm">Bounce Rate</span>
              <span className="font-bold">42%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm">Peak Visit Time</span>
              <span className="font-bold">2-4 PM</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Graphs & Data Visualizations */}
      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <div className="flex items-center justify-between mb-3">
            <div className="font-bold">Visitors Chart (30 days)</div>
          </div>
          <div style={{ width: "100%", height: 240 }}>
            <ResponsiveContainer>
              <AreaChart data={stats.charts.dailyVisitors}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" />
                <XAxis dataKey="_id" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Area type="monotone" dataKey="visitors" stroke="#000" fill="#000" fillOpacity={0.1} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-3">
            <div className="font-bold">Queries Trend (30 days)</div>
          </div>
          <div style={{ width: "100%", height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={stats.charts.queryTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" />
                <XAxis dataKey="_id" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="queries" fill="#000" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Blog, Services, Course Snapshots */}
      <div className="grid lg:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center justify-between mb-3">
            <div className="font-bold">Blog Management</div>
            <Link href="/admin/blogs" className="text-sm text-black font-bold underline">Manage</Link>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm">Total</span>
              <span className="font-bold">{stats.blogs.total}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Published</span>
              <span className="font-bold text-emerald-600">{stats.blogs.published}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Draft</span>
              <span className="font-bold text-amber-600">{stats.blogs.draft}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Scheduled</span>
              <span className="font-bold text-blue-600">{stats.blogs.scheduled}</span>
            </div>
          </div>
          {stats.blogs.topPosts.length > 0 && (
            <div className="mt-3 pt-3 border-t border-zinc-200">
              <div className="text-xs text-zinc-500 mb-2">Top Posts</div>
              {stats.blogs.topPosts.map((post) => (
                <div key={post._id} className="text-sm truncate">{post.title}</div>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-3">
            <div className="font-bold">Services</div>
            <Link href="/admin/services" className="text-sm text-black font-bold underline">Manage</Link>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm">Total</span>
              <span className="font-bold">{stats.services.total}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Active</span>
              <span className="font-bold text-emerald-600">{stats.services.active}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Inactive</span>
              <span className="font-bold text-zinc-500">{stats.services.inactive}</span>
            </div>
          </div>
          {stats.services.mostRequested && (
            <div className="mt-3 pt-3 border-t border-zinc-200">
              <div className="text-xs text-zinc-500 mb-1">Most Requested</div>
              <div className="text-sm font-bold">{stats.services.mostRequested.title}</div>
            </div>
          )}
        </Card>

        <Card>
          <div className="flex items-center justify-between mb-3">
            <div className="font-bold">Courses</div>
            <Link href="/admin/courses" className="text-sm text-black font-bold underline">Manage</Link>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm">Total</span>
              <span className="font-bold">{stats.courses.total}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Active</span>
              <span className="font-bold text-emerald-600">{stats.courses.active}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm">Enrollments</span>
              <span className="font-bold">{stats.courses.enrollments}</span>
            </div>
          </div>
          {stats.courses.mostViewed && (
            <div className="mt-3 pt-3 border-t border-zinc-200">
              <div className="text-xs text-zinc-500 mb-1">Most Viewed</div>
              <div className="text-sm font-bold">{stats.courses.mostViewed.name}</div>
            </div>
          )}
        </Card>
      </div>

      {/* Top Pages & Traffic Sources */}
      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <div className="font-bold mb-3">Top Pages (Today)</div>
          {stats.topPages.today.length === 0 ? (
            <div className="text-sm text-zinc-500">No data yet.</div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase text-zinc-500 border-b border-zinc-200">
                  <th className="py-2">Path</th>
                  <th className="py-2 text-right">Views</th>
                </tr>
              </thead>
              <tbody>
                {stats.topPages.today.map((p) => (
                  <tr key={p._id} className="border-b border-zinc-100">
                    <td className="py-2 truncate max-w-xs">{p._id || "/"}</td>
                    <td className="py-2 text-right font-bold">{p.views}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>
        <Card>
          <div className="font-bold mb-3">Traffic Sources</div>
          {stats.trafficSources.length === 0 ? (
            <div className="text-sm text-zinc-500">No data yet.</div>
          ) : (
            <div style={{ width: "100%", height: 220 }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={stats.trafficSources} dataKey="count" nameKey="_id" outerRadius={80}>
                    {stats.trafficSources.map((s, i) => (
                      <Cell key={i} fill={SOURCE_COLORS[s._id] || "#71717a"} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}
        </Card>
      </div>

      {/* Recent Activity Log */}
      <Card>
        <div className="font-bold mb-3">Recent Activity</div>
        {stats.recentActivity.length === 0 ? (
          <div className="text-sm text-zinc-500">No recent activity.</div>
        ) : (
          <div className="space-y-2">
            {stats.recentActivity.map((activity, i) => (
              <div key={i} className="flex items-center justify-between text-sm py-2 border-b border-zinc-100 last:border-0">
                <span>{activity.action}</span>
                <span className="text-zinc-500">{new Date(activity.time).toLocaleString()} by {activity.by}</span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}
