"use client";

import { useEffect, useState } from "react";
import { Card, PageHeader } from "../components/Card";

interface UserItem {
  _id: string;
  name: string;
  email: string;
  role: string;
  active: boolean;
  lastLogin?: string;
  createdAt: string;
}

const ROLES = [
  { value: "super_admin", label: "Super Admin" },
  { value: "content_manager", label: "Content Manager" },
  { value: "blog_editor", label: "Blog Editor" },
  { value: "marketing_analyst", label: "Marketing Analyst" },
  { value: "course_manager", label: "Course Manager" },
];

export default function UsersPage() {
  const [items, setItems] = useState<UserItem[]>([]);
  const [editing, setEditing] = useState<Partial<UserItem & { password?: string }> | null>(null);
  const [err, setErr] = useState("");

  const load = async () => {
    const r = await fetch("/api/admin/users");
    if (r.status === 403) { setErr("Only Super Admins can manage users."); return; }
    const d = await r.json();
    if (d.ok) setItems(d.data.items);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing) return;
    if (editing._id) {
      await fetch(`/api/admin/users/${editing._id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    } else {
      await fetch("/api/admin/users", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    }
    setEditing(null);
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete user?")) return;
    await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
    load();
  };

  if (err) return <Card><div className="text-red-600">{err}</div></Card>;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users & Roles"
        description={`${items.length} admin users`}
        action={<button onClick={() => setEditing({ name: "", email: "", role: "content_manager", active: true })} className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold">+ New User</button>}
      />

      <Card className="p-0 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase text-zinc-500 border-b border-zinc-200 bg-zinc-50">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Active</th>
              <th className="px-4 py-3">Last Login</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {items.map((u) => (
              <tr key={u._id} className="border-b border-zinc-100 hover:bg-zinc-50">
                <td className="px-4 py-3 font-medium">{u.name}</td>
                <td className="px-4 py-3 text-zinc-500">{u.email}</td>
                <td className="px-4 py-3 text-zinc-500">{u.role.replace("_", " ")}</td>
                <td className="px-4 py-3">{u.active ? "✓" : "—"}</td>
                <td className="px-4 py-3 text-zinc-500">{u.lastLogin ? new Date(u.lastLogin).toLocaleDateString() : "—"}</td>
                <td className="px-4 py-3 text-right space-x-2">
                  <button onClick={() => setEditing(u)} className="text-sm font-bold underline">Edit</button>
                  <button onClick={() => remove(u._id)} className="text-sm text-red-600">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {editing && (
        <div className="fixed inset-0 z-[200] bg-black/50 flex items-center justify-center p-4" onClick={() => setEditing(null)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="font-black text-xl mb-4">{editing._id ? "Edit User" : "New User"}</div>
            <div className="space-y-3 text-sm">
              <input className="input" placeholder="Name" value={editing.name || ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
              <input className="input" placeholder="Email" value={editing.email || ""} onChange={(e) => setEditing({ ...editing, email: e.target.value })} />
              <select className="input" value={editing.role || "content_manager"} onChange={(e) => setEditing({ ...editing, role: e.target.value })}>
                {ROLES.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
              </select>
              <input className="input" type="password" placeholder={editing._id ? "New password (leave blank to keep)" : "Password"} value={editing.password || ""} onChange={(e) => setEditing({ ...editing, password: e.target.value })} />
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={editing.active ?? true} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} />
                <span>Active</span>
              </label>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button onClick={() => setEditing(null)} className="px-4 py-2 text-sm">Cancel</button>
              <button onClick={save} className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold">Save</button>
            </div>
          </div>
        </div>
      )}
      <style jsx global>{`.input { width:100%; border:1px solid #e4e4e7; border-radius:8px; padding:.5rem .75rem; font-size:14px; outline:none } .input:focus { border-color:#000 }`}</style>
    </div>
  );
}
