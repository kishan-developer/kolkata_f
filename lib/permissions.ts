import type { Role } from "./auth";

export const ROLES: Role[] = [
  "super_admin",
  "content_manager",
  "blog_editor",
  "marketing_analyst",
  "course_manager",
];

// Module-level permissions. true => allowed.
export const PERMISSIONS: Record<Role, Record<string, boolean>> = {
  super_admin: {
    dashboard: true,
    queries: true,
    blogs: true,
    services: true,
    courses: true,
    analytics: true,
    users: true,
    notifications: true,
    settings: true,
    comments: true,
  },
  content_manager: {
    dashboard: true,
    queries: true,
    blogs: true,
    services: true,
    courses: true,
    analytics: true,
    notifications: true,
    comments: true,
  },
  blog_editor: {
    dashboard: true,
    blogs: true,
    comments: true,
    notifications: true,
  },
  marketing_analyst: {
    dashboard: true,
    queries: true,
    analytics: true,
    notifications: true,
  },
  course_manager: {
    dashboard: true,
    courses: true,
    notifications: true,
  },
};

export function can(role: Role | undefined, module: string): boolean {
  if (!role) return false;
  return !!PERMISSIONS[role]?.[module];
}
