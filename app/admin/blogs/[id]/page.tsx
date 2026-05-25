"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import NextLink from "next/link";
import { Card, PageHeader } from "../../components/Card";

interface Blog {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content?: string;
  category?: string;
  tags?: string[];
  author?: string;
  thumbnail?: string;
  status: "draft" | "published" | "scheduled";
  featured?: boolean;
  publishAt?: string;
  seo?: { metaTitle?: string; metaDescription?: string };
}

export default function BlogEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [data, setData] = useState<Blog | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<Date | null>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Link.configure({ openOnClick: false }),
      Image,
    ],
    content: "",
    editorProps: { attributes: { class: "prose max-w-none focus:outline-none min-h-[400px] p-4" } },
    immediatelyRender: false,
  });

  useEffect(() => {
    fetch(`/api/admin/blogs/${id}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) {
          setData(d.data);
          editor?.commands.setContent(d.data.content || "");
        }
      });
  }, [id, editor]);

  const save = async (overrides: Partial<Blog> = {}) => {
    if (!data || !editor) return;
    setSaving(true);
    const body = { ...data, ...overrides, content: editor.getHTML() };
    const r = await fetch(`/api/admin/blogs/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const d = await r.json();
    if (d.ok) {
      setData(d.data);
      setSavedAt(new Date());
    }
    setSaving(false);
  };

  if (!data) return <div className="text-zinc-500">Loading...</div>;

  return (
    <div className="space-y-6 text-black">
      <PageHeader
        title="Edit Blog"
        description={savedAt ? `Saved ${savedAt.toLocaleTimeString()}` : "Unsaved changes"}
        action={
          <div className="flex gap-2">
            <NextLink href="/admin/blogs" className="text-sm text-zinc-500 hover:text-black px-3 py-2">← Back</NextLink>
            <button onClick={() => save({ status: "draft" })} disabled={saving} className="bg-zinc-100 hover:bg-zinc-200 text-black px-4 py-2 rounded-lg text-sm font-bold">Save Draft</button>
            <button onClick={() => save({ status: "published" })} disabled={saving} className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-800">Publish</button>
          </div>
        }
      />

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <input
              value={data.title}
              onChange={(e) => setData({ ...data, title: e.target.value })}
              placeholder="Blog title"
              className="w-full text-2xl font-black outline-none placeholder-zinc-300"
            />
            <input
              value={data.excerpt || ""}
              onChange={(e) => setData({ ...data, excerpt: e.target.value })}
              placeholder="Short excerpt..."
              className="w-full mt-2 text-zinc-600 outline-none placeholder-zinc-300"
            />
          </Card>

          <Card className="!p-0">
            <Toolbar editor={editor} />
            {editor && <EditorContent editor={editor} />}
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <div className="font-bold mb-3">Settings</div>
            <div className="space-y-3 text-sm">
              <Field label="Slug">
                <input value={data.slug} onChange={(e) => setData({ ...data, slug: e.target.value })} className="input" />
              </Field>
              <Field label="Category">
                <input value={data.category || ""} onChange={(e) => setData({ ...data, category: e.target.value })} className="input" />
              </Field>
              <Field label="Tags (comma separated)">
                <input
                  value={(data.tags || []).join(", ")}
                  onChange={(e) => setData({ ...data, tags: e.target.value.split(",").map((t) => t.trim()).filter(Boolean) })}
                  className="input"
                />
              </Field>
              <Field label="Author">
                <input value={data.author || ""} onChange={(e) => setData({ ...data, author: e.target.value })} className="input" />
              </Field>
              <Field label="Thumbnail URL">
                <input value={data.thumbnail || ""} onChange={(e) => setData({ ...data, thumbnail: e.target.value })} className="input" />
              </Field>
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={!!data.featured} onChange={(e) => setData({ ...data, featured: e.target.checked })} />
                <span>Featured</span>
              </label>
              <Field label="Status">
                <select value={data.status} onChange={(e) => setData({ ...data, status: e.target.value as Blog["status"] })} className="input">
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="scheduled">Scheduled</option>
                </select>
              </Field>
              {data.status === "scheduled" && (
                <Field label="Publish at">
                  <input
                    type="datetime-local"
                    value={data.publishAt ? new Date(data.publishAt).toISOString().slice(0, 16) : ""}
                    onChange={(e) => setData({ ...data, publishAt: e.target.value })}
                    className="input"
                  />
                </Field>
              )}
            </div>
          </Card>

          <Card>
            <div className="font-bold mb-3">SEO</div>
            <div className="space-y-3 text-sm">
              <Field label="Meta Title">
                <input
                  value={data.seo?.metaTitle || ""}
                  onChange={(e) => setData({ ...data, seo: { ...data.seo, metaTitle: e.target.value } })}
                  className="input"
                />
              </Field>
              <Field label="Meta Description">
                <textarea
                  value={data.seo?.metaDescription || ""}
                  onChange={(e) => setData({ ...data, seo: { ...data.seo, metaDescription: e.target.value } })}
                  className="input min-h-[80px]"
                />
              </Field>
            </div>
          </Card>
        </div>
      </div>

      <style jsx global>{`
        .input { width: 100%; border: 1px solid #e4e4e7; border-radius: 8px; padding: 0.5rem 0.75rem; font-size: 14px; outline: none; }
        .input:focus { border-color: #000; }
        .prose { font-size: 15px; }
      `}</style>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">{label}</div>
      {children}
    </div>
  );
}

function Toolbar({ editor }: { editor: ReturnType<typeof useEditor> | null }) {
  if (!editor) return null;
  const btn = "px-2 py-1 text-sm rounded hover:bg-zinc-100 border border-transparent";
  const active = "bg-black text-white hover:bg-black";
  return (
    <div className="flex flex-wrap gap-1 p-2 border-b border-zinc-200">
      <button onClick={() => editor.chain().focus().toggleBold().run()} className={`${btn} ${editor.isActive("bold") ? active : ""}`}><b>B</b></button>
      <button onClick={() => editor.chain().focus().toggleItalic().run()} className={`${btn} ${editor.isActive("italic") ? active : ""}`}><i>I</i></button>
      <button onClick={() => editor.chain().focus().toggleStrike().run()} className={`${btn} ${editor.isActive("strike") ? active : ""}`}>S</button>
      <span className="w-px bg-zinc-200 mx-1" />
      <button onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={`${btn} ${editor.isActive("heading", { level: 2 }) ? active : ""}`}>H2</button>
      <button onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={`${btn} ${editor.isActive("heading", { level: 3 }) ? active : ""}`}>H3</button>
      <button onClick={() => editor.chain().focus().toggleBulletList().run()} className={`${btn} ${editor.isActive("bulletList") ? active : ""}`}>•</button>
      <button onClick={() => editor.chain().focus().toggleOrderedList().run()} className={`${btn} ${editor.isActive("orderedList") ? active : ""}`}>1.</button>
      <button onClick={() => editor.chain().focus().toggleBlockquote().run()} className={`${btn} ${editor.isActive("blockquote") ? active : ""}`}>"</button>
      <span className="w-px bg-zinc-200 mx-1" />
      <button
        onClick={() => {
          const url = prompt("URL");
          if (url) editor.chain().focus().setLink({ href: url }).run();
        }}
        className={btn}
      >link</button>
      <button
        onClick={() => {
          const url = prompt("Image URL");
          if (url) editor.chain().focus().setImage({ src: url }).run();
        }}
        className={btn}
      >image</button>
    </div>
  );
}
