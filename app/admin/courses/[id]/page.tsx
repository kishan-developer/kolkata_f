"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import NextLink from "next/link";
import { Card, PageHeader } from "../../components/Card";

interface Course {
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

export default function CourseEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [data, setData] = useState<Course | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<Date | null>(null);

  useEffect(() => {
    fetch(`/api/admin/courses/${id}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) setData(d.data);
      });
  }, [id]);

  const save = async () => {
    if (!data) return;
    setSaving(true);
    const r = await fetch(`/api/admin/courses/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const d = await r.json();
    if (d.ok) {
      setData(d.data);
      setSavedAt(new Date());
    }
    setSaving(false);
  };

  const addModule = () => {
    if (!data) return;
    setData({
      ...data,
      modules: [...data.modules, { title: "", lessons: [] }],
    });
  };

  const updateModule = (index: number, title: string) => {
    if (!data) return;
    const modules = [...data.modules];
    modules[index].title = title;
    setData({ ...data, modules });
  };

  const deleteModule = (index: number) => {
    if (!data) return;
    const modules = data.modules.filter((_, i) => i !== index);
    setData({ ...data, modules });
  };

  const addLesson = (moduleIndex: number) => {
    if (!data) return;
    const modules = [...data.modules];
    modules[moduleIndex].lessons.push({ title: "", videoUrl: "", duration: "", files: [] });
    setData({ ...data, modules });
  };

  const updateLesson = (moduleIndex: number, lessonIndex: number, field: string, value: string) => {
    if (!data) return;
    const modules = [...data.modules];
    modules[moduleIndex].lessons[lessonIndex] = { ...modules[moduleIndex].lessons[lessonIndex], [field]: value };
    setData({ ...data, modules });
  };

  const deleteLesson = (moduleIndex: number, lessonIndex: number) => {
    if (!data) return;
    const modules = [...data.modules];
    modules[moduleIndex].lessons = modules[moduleIndex].lessons.filter((_, i) => i !== lessonIndex);
    setData({ ...data, modules });
  };

  if (!data) return <div className="text-zinc-500">Loading...</div>;

  return (
    <div className="space-y-6 text-black">
      <PageHeader
        title="Edit Course"
        description={savedAt ? `Saved ${savedAt.toLocaleTimeString()}` : "Unsaved changes"}
        action={
          <div className="flex gap-2">
            <NextLink href="/admin/courses" className="text-sm text-zinc-500 hover:text-black px-3 py-2">← Back</NextLink>
            <button onClick={save} disabled={saving} className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-800">
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        }
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <input
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              placeholder="Course name"
              className="w-full text-2xl font-black outline-none placeholder-zinc-300"
            />
            <textarea
              value={data.description || ""}
              onChange={(e) => setData({ ...data, description: e.target.value })}
              placeholder="Course description..."
              className="w-full mt-2 text-zinc-600 outline-none placeholder-zinc-300 min-h-[100px]"
            />
          </Card>

          <Card>
            <div className="font-bold mb-3">Modules & Lessons</div>
            <div className="space-y-4">
              {data.modules.map((module, mi) => (
                <div key={mi} className="border border-zinc-200 rounded-lg p-4">
                  <div className="flex gap-2 mb-3">
                    <input
                      value={module.title || ""}
                      onChange={(e) => updateModule(mi, e.target.value)}
                      placeholder="Module title"
                      className="flex-1 font-bold outline-none"
                    />
                    <button onClick={() => deleteModule(mi)} className="text-red-600 text-sm hover:underline">Delete</button>
                  </div>
                  <div className="space-y-2 ml-4">
                    {module.lessons.map((lesson, li) => (
                      <div key={li} className="border-l-2 border-zinc-200 pl-4">
                        <div className="flex gap-2 mb-2">
                          <input
                            value={lesson.title || ""}
                            onChange={(e) => updateLesson(mi, li, "title", e.target.value)}
                            placeholder="Lesson title"
                            className="flex-1 outline-none text-sm"
                          />
                          <button onClick={() => deleteLesson(mi, li)} className="text-red-600 text-xs hover:underline">Delete</button>
                        </div>
                        <input
                          value={lesson.videoUrl || ""}
                          onChange={(e) => updateLesson(mi, li, "videoUrl", e.target.value)}
                          placeholder="Video URL"
                          className="w-full outline-none text-sm mb-1"
                        />
                        <input
                          value={lesson.duration || ""}
                          onChange={(e) => updateLesson(mi, li, "duration", e.target.value)}
                          placeholder="Duration (e.g., 10:30)"
                          className="w-full outline-none text-sm"
                        />
                      </div>
                    ))}
                    <button onClick={() => addLesson(mi)} className="text-sm text-black font-bold hover:underline">
                      + Add Lesson
                    </button>
                  </div>
                </div>
              ))}
              <button onClick={addModule} className="w-full border-2 border-dashed border-zinc-200 rounded-lg p-4 text-zinc-500 hover:border-black hover:text-black">
                + Add Module
              </button>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <div className="font-bold mb-3">Settings</div>
            <div className="space-y-3 text-sm">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Slug</div>
                <input value={data.slug} onChange={(e) => setData({ ...data, slug: e.target.value })} className="input" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Category</div>
                <input value={data.category || ""} onChange={(e) => setData({ ...data, category: e.target.value })} className="input" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Instructor</div>
                <input value={data.instructor || ""} onChange={(e) => setData({ ...data, instructor: e.target.value })} className="input" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Duration</div>
                <input value={data.duration || ""} onChange={(e) => setData({ ...data, duration: e.target.value })} className="input" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Price</div>
                <input type="number" value={data.price} onChange={(e) => setData({ ...data, price: Number(e.target.value) })} className="input" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Thumbnail URL</div>
                <input value={data.thumbnail || ""} onChange={(e) => setData({ ...data, thumbnail: e.target.value })} className="input" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Status</div>
                <select value={data.status} onChange={(e) => setData({ ...data, status: e.target.value as Course["status"] })} className="input">
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>
          </Card>

          <Card>
            <div className="font-bold mb-3">SEO</div>
            <div className="space-y-3 text-sm">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Meta Title</div>
                <input
                  value={data.seo?.metaTitle || ""}
                  onChange={(e) => setData({ ...data, seo: { ...data.seo, metaTitle: e.target.value } })}
                  className="input"
                />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Meta Description</div>
                <textarea
                  value={data.seo?.metaDescription || ""}
                  onChange={(e) => setData({ ...data, seo: { ...data.seo, metaDescription: e.target.value } })}
                  className="input min-h-[80px]"
                />
              </div>
            </div>
          </Card>
        </div>
      </div>

      <style jsx global>{`
        .input { width: 100%; border: 1px solid #e4e4e7; border-radius: 8px; padding: 0.5rem 0.75rem; font-size: 14px; outline: none; }
        .input:focus { border-color: #000; }
      `}</style>
    </div>
  );
}
