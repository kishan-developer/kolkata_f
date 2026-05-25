import slugify from "slugify";
import bcrypt from "bcryptjs";

export interface Blog {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  category?: string;
  tags?: string[];
  author?: string;
  authorRole?: string;
  thumbnail?: string;
  status: "draft" | "published" | "scheduled";
  featured: boolean;
  publishAt?: string;
  publishedAt?: string;
  views: number;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  _id: string;
  blog: string;
  blogTitle?: string;
  blogSlug?: string;
  name?: string;
  email?: string;
  text?: string;
  status: "pending" | "approved" | "rejected" | "spam";
  createdAt: string;
  updatedAt: string;
}

export interface Course {
  _id: string;
  name: string;
  slug: string;
  category?: string;
  instructor?: string;
  duration?: string;
  price: number;
  thumbnail?: string;
  description?: string;
  status: "active" | "inactive";
  modules: Array<{
    title?: string;
    lessons: Array<{
      title?: string;
      videoUrl?: string;
      duration?: string;
      files?: Array<{ name?: string; url?: string }>;
    }>;
  }>;
  enrollmentsCount: number;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface Service {
  _id: string;
  title: string;
  slug: string;
  category?: string;
  icon?: string;
  shortDesc?: string;
  longDesc?: string;
  gallery?: string[];
  status: "active" | "inactive";
  order: number;
  clicks: number;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: "super_admin" | "content_manager" | "blog_editor" | "marketing_analyst" | "course_manager";
  active: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Query {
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

export interface Notification {
  _id: string;
  user?: string;
  type: "new_query" | "daily_summary" | "blog_scheduled" | "low_perf_page" | "course_enrollment" | "system";
  title?: string;
  message?: string;
  link?: string;
  read: boolean;
  createdAt: string;
  updatedAt: string;
}

class InMemoryBlogStore {
  private blogs: Map<string, Blog> = new Map();
  private nextId = 1;

  getAll(filters?: { status?: string; q?: string }): Blog[] {
    let items = Array.from(this.blogs.values());
    if (filters?.status && filters.status !== "all") {
      items = items.filter((b) => b.status === filters.status);
    }
    if (filters?.q) {
      const q = filters.q.toLowerCase();
      items = items.filter((b) => b.title.toLowerCase().includes(q));
    }
    return items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getById(id: string): Blog | undefined {
    return this.blogs.get(id);
  }

  create(data: Partial<Blog>): Blog {
    const id = String(this.nextId++);
    const slug =
      data.slug ||
      slugify(data.title || "untitled", { lower: true, strict: true }) + "-" + Date.now().toString(36);
    const now = new Date().toISOString();
    const blog: Blog = {
      _id: id,
      title: data.title || "Untitled",
      slug,
      excerpt: data.excerpt,
      content: data.content || "",
      category: data.category,
      tags: data.tags || [],
      author: data.author,
      authorRole: data.authorRole,
      thumbnail: data.thumbnail,
      status: data.status || "draft",
      featured: data.featured || false,
      publishAt: data.publishAt,
      publishedAt: data.publishedAt,
      views: data.views || 0,
      seo: data.seo,
      createdAt: now,
      updatedAt: now,
    };
    this.blogs.set(id, blog);
    return blog;
  }

  update(id: string, data: Partial<Blog>): Blog | undefined {
    const blog = this.blogs.get(id);
    if (!blog) return undefined;
    const updated: Blog = {
      ...blog,
      ...data,
      _id: blog._id,
      slug: data.slug || blog.slug,
      createdAt: blog.createdAt,
      updatedAt: new Date().toISOString(),
    };
    if (data.status === "published" && !data.publishedAt && !blog.publishedAt) {
      updated.publishedAt = new Date().toISOString();
    }
    this.blogs.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.blogs.delete(id);
  }
}

class InMemoryCommentStore {
  private comments: Map<string, Comment> = new Map();
  private nextId = 1;

  getAll(filters?: { status?: string }): Comment[] {
    let items = Array.from(this.comments.values());
    if (filters?.status && filters.status !== "all") {
      items = items.filter((c) => c.status === filters.status);
    }
    return items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getById(id: string): Comment | undefined {
    return this.comments.get(id);
  }

  create(data: Partial<Comment>): Comment {
    const id = String(this.nextId++);
    const now = new Date().toISOString();
    const comment: Comment = {
      _id: id,
      blog: data.blog || "",
      blogTitle: data.blogTitle,
      blogSlug: data.blogSlug,
      name: data.name,
      email: data.email,
      text: data.text,
      status: data.status || "pending",
      createdAt: now,
      updatedAt: now,
    };
    this.comments.set(id, comment);
    return comment;
  }

  update(id: string, data: Partial<Comment>): Comment | undefined {
    const comment = this.comments.get(id);
    if (!comment) return undefined;
    const updated: Comment = {
      ...comment,
      ...data,
      _id: comment._id,
      createdAt: comment.createdAt,
      updatedAt: new Date().toISOString(),
    };
    this.comments.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.comments.delete(id);
  }
}

class InMemoryCourseStore {
  private courses: Map<string, Course> = new Map();
  private nextId = 1;

  getAll(): Course[] {
    return Array.from(this.courses.values()).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getById(id: string): Course | undefined {
    return this.courses.get(id);
  }

  create(data: Partial<Course>): Course {
    const id = String(this.nextId++);
    const slug = data.slug || slugify(data.name || "course", { lower: true, strict: true });
    const now = new Date().toISOString();
    const course: Course = {
      _id: id,
      name: data.name || "Untitled Course",
      slug,
      category: data.category,
      instructor: data.instructor,
      duration: data.duration,
      price: data.price || 0,
      thumbnail: data.thumbnail,
      description: data.description,
      status: data.status || "active",
      modules: data.modules || [],
      enrollmentsCount: data.enrollmentsCount || 0,
      seo: data.seo,
      createdAt: now,
      updatedAt: now,
    };
    this.courses.set(id, course);
    return course;
  }

  update(id: string, data: Partial<Course>): Course | undefined {
    const course = this.courses.get(id);
    if (!course) return undefined;
    const updated: Course = {
      ...course,
      ...data,
      _id: course._id,
      slug: data.slug || course.slug,
      createdAt: course.createdAt,
      updatedAt: new Date().toISOString(),
    };
    this.courses.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.courses.delete(id);
  }
}

class InMemoryServiceStore {
  private services: Map<string, Service> = new Map();
  private nextId = 1;

  getAll(): Service[] {
    return Array.from(this.services.values()).sort((a, b) => a.order - b.order || new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getById(id: string): Service | undefined {
    return this.services.get(id);
  }

  create(data: Partial<Service>): Service {
    const id = String(this.nextId++);
    const slug = data.slug || slugify(data.title || "service", { lower: true, strict: true });
    const now = new Date().toISOString();
    const service: Service = {
      _id: id,
      title: data.title || "Untitled Service",
      slug,
      category: data.category,
      icon: data.icon,
      shortDesc: data.shortDesc,
      longDesc: data.longDesc,
      gallery: data.gallery,
      status: data.status || "active",
      order: data.order || 0,
      clicks: data.clicks || 0,
      seo: data.seo,
      createdAt: now,
      updatedAt: now,
    };
    this.services.set(id, service);
    return service;
  }

  update(id: string, data: Partial<Service>): Service | undefined {
    const service = this.services.get(id);
    if (!service) return undefined;
    const updated: Service = {
      ...service,
      ...data,
      _id: service._id,
      slug: data.slug || service.slug,
      createdAt: service.createdAt,
      updatedAt: new Date().toISOString(),
    };
    this.services.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.services.delete(id);
  }

  reorder(items: Array<{ id: string; order: number }>): void {
    items.forEach(({ id, order }) => {
      const service = this.services.get(id);
      if (service) {
        service.order = order;
        this.services.set(id, service);
      }
    });
  }
}

class InMemoryUserStore {
  private users: Map<string, User> = new Map();
  private nextId = 1;

  getAll(): User[] {
    return Array.from(this.users.values()).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getById(id: string): User | undefined {
    return this.users.get(id);
  }

  getByEmail(email: string): User | undefined {
    return Array.from(this.users.values()).find((u) => u.email.toLowerCase() === email.toLowerCase());
  }

  async create(data: { name: string; email: string; password: string; role: User["role"] }): Promise<User> {
    const id = String(this.nextId++);
    const now = new Date().toISOString();
    const passwordHash = await bcrypt.hash(data.password, 10);
    const user: User = {
      _id: id,
      name: data.name,
      email: data.email.toLowerCase(),
      role: data.role,
      active: true,
      createdAt: now,
      updatedAt: now,
    };
    // Store passwordHash separately (not in User interface)
    (user as any).passwordHash = passwordHash;
    this.users.set(id, user);
    return user;
  }

  async verifyPassword(email: string, password: string): Promise<User | null> {
    const user = this.getByEmail(email);
    if (!user || !(user as any).passwordHash) return null;
    const valid = await bcrypt.compare(password, (user as any).passwordHash);
    return valid ? user : null;
  }

  update(id: string, data: Partial<User>): User | undefined {
    const user = this.users.get(id);
    if (!user) return undefined;
    const updated: User = {
      ...user,
      ...data,
      _id: user._id,
      email: data.email ? data.email.toLowerCase() : user.email,
      createdAt: user.createdAt,
      updatedAt: new Date().toISOString(),
    };
    this.users.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.users.delete(id);
  }
}

class InMemoryQueryStore {
  private queries: Map<string, Query> = new Map();
  private nextId = 1;

  getAll(filters?: {
    status?: string;
    priority?: string;
    category?: string;
    source?: string;
    assigned?: string;
    q?: string;
  }): Query[] {
    let items = Array.from(this.queries.values());
    if (filters?.status && filters.status !== "all") {
      items = items.filter((q) => q.status === filters.status);
    }
    if (filters?.priority && filters.priority !== "all") {
      items = items.filter((q) => q.priority === filters.priority);
    }
    if (filters?.category && filters.category !== "all") {
      items = items.filter((q) => q.category === filters.category);
    }
    if (filters?.source && filters.source !== "all") {
      items = items.filter((q) => q.source === filters.source);
    }
    if (filters?.assigned === "assigned") {
      items = items.filter((q) => q.assignedTo);
    }
    if (filters?.assigned === "unassigned") {
      items = items.filter((q) => !q.assignedTo);
    }
    if (filters?.q) {
      const q = filters.q.toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.email.toLowerCase().includes(q) ||
          item.message.toLowerCase().includes(q) ||
          item.subject?.toLowerCase().includes(q) ||
          item._id.toLowerCase().includes(q)
      );
    }
    return items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getById(id: string): Query | undefined {
    return this.queries.get(id);
  }

  create(data: Partial<Query>): Query {
    const id = String(this.nextId++);
    const now = new Date().toISOString();
    const query: Query = {
      _id: id,
      name: data.name || "",
      email: data.email || "",
      phone: data.phone,
      message: data.message || "",
      pageOrigin: data.pageOrigin,
      source: data.source,
      status: data.status || "new",
      assignedTo: data.assignedTo,
      assignedName: data.assignedName,
      notes: data.notes || [],
      timeline: data.timeline || [],
      createdAt: now,
      updatedAt: now,
    };
    this.queries.set(id, query);
    return query;
  }

  update(id: string, data: Partial<Query>): Query | undefined {
    const query = this.queries.get(id);
    if (!query) return undefined;
    const updated: Query = {
      ...query,
      ...data,
      _id: query._id,
      createdAt: query.createdAt,
      updatedAt: new Date().toISOString(),
    };
    this.queries.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.queries.delete(id);
  }
}

class InMemoryNotificationStore {
  private notifications: Map<string, Notification> = new Map();
  private nextId = 1;

  getAll(): Notification[] {
    return Array.from(this.notifications.values()).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getById(id: string): Notification | undefined {
    return this.notifications.get(id);
  }

  create(data: Partial<Notification>): Notification {
    const id = String(this.nextId++);
    const now = new Date().toISOString();
    const notification: Notification = {
      _id: id,
      user: data.user,
      type: data.type || "system",
      title: data.title,
      message: data.message,
      link: data.link,
      read: data.read || false,
      createdAt: now,
      updatedAt: now,
    };
    this.notifications.set(id, notification);
    return notification;
  }

  update(id: string, data: Partial<Notification>): Notification | undefined {
    const notification = this.notifications.get(id);
    if (!notification) return undefined;
    const updated: Notification = {
      ...notification,
      ...data,
      _id: notification._id,
      createdAt: notification.createdAt,
      updatedAt: new Date().toISOString(),
    };
    this.notifications.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.notifications.delete(id);
  }

  markAllRead(): void {
    this.notifications.forEach((n) => {
      n.read = true;
    });
  }
}

export const blogStore = new InMemoryBlogStore();
export const commentStore = new InMemoryCommentStore();
export const courseStore = new InMemoryCourseStore();
export const serviceStore = new InMemoryServiceStore();
export const userStore = new InMemoryUserStore();
export const queryStore = new InMemoryQueryStore();
export const notificationStore = new InMemoryNotificationStore();
