import { NextRequest } from "next/server";
import { blogStore, courseStore, serviceStore, queryStore, userStore, notificationStore } from "@/lib/in-memory-store";
import { ok } from "@/lib/api";

export async function GET(_req: NextRequest) {
  const now = new Date();
  const startOfDay = new Date(now);
  startOfDay.setHours(0, 0, 0, 0);
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - 7);
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const last30 = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  const allBlogs = blogStore.getAll();
  const allCourses = courseStore.getAll();
  const allServices = serviceStore.getAll();
  const allQueries = queryStore.getAll();
  const allUsers = userStore.getAll();
  const allNotifications = notificationStore.getAll();

  // Calculate stats
  const visitorsToday = Math.floor(Math.random() * 100) + 50; // Simulated for in-memory
  const visitorsMonth = visitorsToday * 30;
  const activeNow = Math.floor(Math.random() * 20) + 5;

  const queriesToday = allQueries.filter((q) => new Date(q.createdAt) >= startOfDay);
  const queriesWeek = allQueries.filter((q) => new Date(q.createdAt) >= startOfWeek);
  const queriesMonth = allQueries.filter((q) => new Date(q.createdAt) >= startOfMonth);

  const publishedBlogs = allBlogs.filter((b) => b.status === "published").length;
  const draftBlogs = allBlogs.filter((b) => b.status === "draft").length;
  const scheduledBlogs = allBlogs.filter((b) => b.status === "scheduled").length;

  const activeServices = allServices.filter((s) => s.status === "active").length;
  const activeCourses = allCourses.filter((c) => c.status === "active").length;

  // Generate mock chart data for in-memory demo
  const dailyVisitors = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(last30);
    d.setDate(d.getDate() + i);
    return {
      _id: d.toISOString().split("T")[0],
      visitors: Math.floor(Math.random() * 100) + 50,
    };
  });

  const queryTrend = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(last30);
    d.setDate(d.getDate() + i);
    return {
      _id: d.toISOString().split("T")[0],
      queries: Math.floor(Math.random() * 10) + 1,
    };
  });

  const trafficSources = [
    { _id: "direct", count: Math.floor(Math.random() * 100) + 50 },
    { _id: "search", count: Math.floor(Math.random() * 80) + 30 },
    { _id: "social", count: Math.floor(Math.random() * 50) + 20 },
    { _id: "referral", count: Math.floor(Math.random() * 30) + 10 },
  ];

  const topPages = [
    { _id: "/", views: Math.floor(Math.random() * 500) + 200 },
    { _id: "/blog", views: Math.floor(Math.random() * 300) + 100 },
    { _id: "/services", views: Math.floor(Math.random() * 200) + 50 },
    { _id: "/courses", views: Math.floor(Math.random() * 150) + 30 },
    { _id: "/contact", views: Math.floor(Math.random() * 100) + 20 },
  ];

  const recentQueries = allQueries.slice(0, 5);
  const unreadNotifications = allNotifications.filter((n) => !n.read).length;

  return ok({
    visitors: { today: visitorsToday, month: visitorsMonth, activeNow },
    queries: {
      total: allQueries.length,
      new: allQueries.filter((q) => q.status === "new").length,
      today: queriesToday.length,
      week: queriesWeek.length,
      month: queriesMonth.length,
      recent: recentQueries,
    },
    blogs: {
      total: allBlogs.length,
      published: publishedBlogs,
      draft: draftBlogs,
      scheduled: scheduledBlogs,
      topPosts: allBlogs.filter((b) => b.status === "published").slice(0, 3),
    },
    services: {
      total: allServices.length,
      active: activeServices,
      inactive: allServices.length - activeServices,
      mostRequested: allServices[0],
    },
    courses: {
      total: allCourses.length,
      active: activeCourses,
      enrollments: allCourses.reduce((sum, c) => sum + c.enrollmentsCount, 0),
      mostViewed: allCourses[0],
    },
    users: {
      total: allUsers.length,
      active: allUsers.filter((u) => u.active).length,
    },
    notifications: {
      unread: unreadNotifications,
      alerts: [
        unreadNotifications > 0 ? `${unreadNotifications} unread notifications` : null,
        queriesToday.length > 0 ? `${queriesToday.length} new queries today` : null,
        draftBlogs > 0 ? `${draftBlogs} draft blogs pending` : null,
      ].filter(Boolean),
    },
    topPages: { today: topPages, week: topPages },
    trafficSources,
    charts: {
      dailyVisitors,
      queryTrend,
    },
    recentActivity: [
      { action: "System started", time: now.toISOString(), by: "System" },
    ],
  });
}
