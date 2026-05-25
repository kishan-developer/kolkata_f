"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, PageHeader } from "../components/Card";

interface Course {
  _id: string;
  name: string;
  slug: string;
  category?: string;
  instructor?: string;
  duration?: string;
  price?: number;
  status: "active" | "inactive";
  enrollmentsCount?: number;
}

export default function CoursesPage() {
  const [items, setItems] = useState<Course[]>([]);
  const [editing, setEditing] = useState<Partial<Course> | null>(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const r = await fetch("/api/admin/courses");
    const d = await r.json();
    if (d.ok) setItems(d.data.items);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing?.name) return;
    if (editing._id) {
      await fetch(`/api/admin/courses/${editing._id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    } else {
      await fetch("/api/admin/courses", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    }
    setEditing(null);
    load();
  };

  const remove = async (id: string) => {
    if (!confirm("Delete?")) return;
    await fetch(`/api/admin/courses/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Courses"
        description={`${items.length} courses`}
        action={<button onClick={() => setEditing({ name: "", status: "active", price: 0 })} className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold">+ New Course</button>}
      />

      <Card className="p-0 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase text-zinc-500 border-b border-zinc-200 bg-zinc-50">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Instructor</th>
              <th className="px-4 py-3">Duration</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Enrollments</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {loading ? <tr><td colSpan={8} className="px-4 py-6 text-center text-zinc-500">Loading...</td></tr>
              : items.length === 0 ? <tr><td colSpan={8} className="px-4 py-6 text-center text-zinc-500">No courses yet.</td></tr>
              : items.map((c) => (
                <tr key={c._id} className="border-b border-zinc-100 hover:bg-zinc-50">
                  <td className="px-4 py-3 font-medium">{c.name}</td>
                  <td className="px-4 py-3 text-zinc-500">{c.category || "—"}</td>
                  <td className="px-4 py-3 text-zinc-500">{c.instructor || "—"}</td>
                  <td className="px-4 py-3 text-zinc-500">{c.duration || "—"}</td>
                  <td className="px-4 py-3 text-zinc-500">₹{c.price || 0}</td>
                  <td className="px-4 py-3 text-zinc-500">{c.enrollmentsCount || 0}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${c.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-zinc-200 text-zinc-700"}`}>{c.status}</span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-2">
                    <button onClick={() => setEditing(c)} className="text-sm font-bold underline">Edit</button>
                    <button onClick={() => remove(c._id)} className="text-sm text-red-600">Delete</button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </Card>

      {editing && (
        <div className="fixed inset-0 z-[200] bg-black/50 flex items-center justify-center p-4" onClick={() => setEditing(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
            <div className="font-black text-xl mb-4">{editing._id ? "Edit Course" : "New Course"}</div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <input className="input col-span-2" placeholder="Course name" value={editing.name || ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
              <input className="input" placeholder="Category" value={editing.category || ""} onChange={(e) => setEditing({ ...editing, category: e.target.value })} />
              <input className="input" placeholder="Instructor" value={editing.instructor || ""} onChange={(e) => setEditing({ ...editing, instructor: e.target.value })} />
              <input className="input" placeholder="Duration (e.g. 6 weeks)" value={editing.duration || ""} onChange={(e) => setEditing({ ...editing, duration: e.target.value })} />
              <input className="input" type="number" placeholder="Price (INR)" value={editing.price || 0} onChange={(e) => setEditing({ ...editing, price: Number(e.target.value) })} />
              <select className="input col-span-2" value={editing.status || "active"} onChange={(e) => setEditing({ ...editing, status: e.target.value as Course["status"] })}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <p className="text-xs text-zinc-500 mt-3">Modules/lessons can be added via the API endpoint for now. Full curriculum builder coming next.</p>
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
