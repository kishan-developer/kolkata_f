"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import NextLink from "next/link";
import { Card, PageHeader } from "../../components/Card";

interface User {
  _id: string;
  name: string;
  email: string;
  role: "super_admin" | "content_manager" | "blog_editor" | "marketing_analyst" | "course_manager";
  active: boolean;
  lastLogin?: string;
  createdAt: string;
  updatedAt: string;
}

export default function UserEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [data, setData] = useState<User | null>(null);
  const [password, setPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<Date | null>(null);

  useEffect(() => {
    fetch(`/api/admin/users/${id}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) setData(d.data);
      });
  }, [id]);

  const save = async () => {
    if (!data) return;
    setSaving(true);
    const body: any = { ...data };
    if (password) body.password = password;
    const r = await fetch(`/api/admin/users/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const d = await r.json();
    if (d.ok) {
      setData(d.data);
      setPassword("");
      setSavedAt(new Date());
    }
    setSaving(false);
  };

  if (!data) return <div className="text-zinc-500">Loading...</div>;

  return (
    <div className="space-y-6 text-black">
      <PageHeader
        title="Edit User"
        description={savedAt ? `Saved ${savedAt.toLocaleTimeString()}` : "Unsaved changes"}
        action={
          <div className="flex gap-2">
            <NextLink href="/admin/users" className="text-sm text-zinc-500 hover:text-black px-3 py-2">← Back</NextLink>
            <button onClick={save} disabled={saving} className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-800">
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        }
      />

      <div className="max-w-2xl">
        <Card>
          <div className="space-y-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Name</div>
              <input
                value={data.name}
                onChange={(e) => setData({ ...data, name: e.target.value })}
                className="input"
              />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Email</div>
              <input
                type="email"
                value={data.email}
                onChange={(e) => setData({ ...data, email: e.target.value })}
                className="input"
              />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">New Password (leave blank to keep current)</div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password to change"
                className="input"
              />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Role</div>
              <select
                value={data.role}
                onChange={(e) => setData({ ...data, role: e.target.value as User["role"] })}
                className="input"
              >
                <option value="super_admin">Super Admin</option>
                <option value="content_manager">Content Manager</option>
                <option value="blog_editor">Blog Editor</option>
                <option value="marketing_analyst">Marketing Analyst</option>
                <option value="course_manager">Course Manager</option>
              </select>
            </div>
            <div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={data.active}
                  onChange={(e) => setData({ ...data, active: e.target.checked })}
                />
                <span className="text-sm font-bold">Active</span>
              </label>
            </div>
            <div className="pt-4 border-t border-zinc-200">
              <div className="text-xs text-zinc-500">
                Last Login: {data.lastLogin ? new Date(data.lastLogin).toLocaleString() : "Never"}
              </div>
              <div className="text-xs text-zinc-500">
                Created: {new Date(data.createdAt).toLocaleString()}
              </div>
            </div>
          </div>
        </Card>
      </div>

      <style jsx global>{`
        .input { width: 100%; border: 1px solid #e4e4e7; border-radius: 8px; padding: 0.5rem 0.75rem; font-size: 14px; outline: none; }
        .input:focus { border-color: #000; }
      `}</style>
    </div>
  );
}
