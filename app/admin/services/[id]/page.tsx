"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import NextLink from "next/link";
import { Card, PageHeader } from "../../components/Card";

interface Service {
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
  clicks?: number;
  price?: number;
  tags?: string[];
  seo?: { metaTitle?: string; metaDescription?: string; keywords?: string };
  createdAt: string;
  updatedAt: string;
}

export default function ServiceEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [data, setData] = useState<Service | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [newTag, setNewTag] = useState("");
  const [newGalleryUrl, setNewGalleryUrl] = useState("");

  useEffect(() => {
    fetch(`/api/admin/services/${id}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.ok) setData(d.data);
      });
  }, [id]);

  const save = async () => {
    if (!data) return;
    setSaving(true);
    const r = await fetch(`/api/admin/services/${id}`, {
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

  const addTag = () => {
    if (!data || !newTag.trim()) return;
    setData({
      ...data,
      tags: [...(data.tags || []), newTag.trim()],
    });
    setNewTag("");
  };

  const removeTag = (index: number) => {
    if (!data) return;
    const tags = data.tags?.filter((_, i) => i !== index);
    setData({ ...data, tags });
  };

  const addGalleryImage = () => {
    if (!data || !newGalleryUrl.trim()) return;
    setData({
      ...data,
      gallery: [...(data.gallery || []), newGalleryUrl.trim()],
    });
    setNewGalleryUrl("");
  };

  const removeGalleryImage = (index: number) => {
    if (!data) return;
    const gallery = data.gallery?.filter((_, i) => i !== index);
    setData({ ...data, gallery });
  };

  if (!data) return <div className="text-zinc-500">Loading...</div>;

  return (
    <div className="space-y-6 text-black">
      <PageHeader
        title="Edit Service"
        description={savedAt ? `Saved ${savedAt.toLocaleTimeString()}` : "Unsaved changes"}
        action={
          <div className="flex gap-2">
            <NextLink href="/admin/services" className="text-sm text-zinc-500 hover:text-black px-3 py-2">← Back</NextLink>
            <button onClick={save} disabled={saving} className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-800">
              {saving ? "Saving..." : "Save"}
            </button>
          </div>
        }
      />

      {/* Service Analytics */}
      <Card>
        <div className="font-bold mb-3">Service Insights</div>
        <div className="grid md:grid-cols-4 gap-4">
          <div className="text-center p-3 bg-zinc-50 rounded-lg">
            <div className="text-2xl font-black">{data.clicks || 0}</div>
            <div className="text-xs text-zinc-500 uppercase">Total Views</div>
          </div>
          <div className="text-center p-3 bg-zinc-50 rounded-lg">
            <div className="text-2xl font-black">—</div>
            <div className="text-xs text-zinc-500 uppercase">Traffic Source</div>
          </div>
          <div className="text-center p-3 bg-zinc-50 rounded-lg">
            <div className="text-2xl font-black">—</div>
            <div className="text-xs text-zinc-500 uppercase">Conversion Clicks</div>
          </div>
          <div className="text-center p-3 bg-zinc-50 rounded-lg">
            <div className="text-sm font-bold">{new Date(data.updatedAt).toLocaleString()}</div>
            <div className="text-xs text-zinc-500 uppercase">Last Updated</div>
          </div>
        </div>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <input
              value={data.title}
              onChange={(e) => setData({ ...data, title: e.target.value })}
              placeholder="Service title"
              className="w-full text-2xl font-black outline-none placeholder-zinc-300"
            />
            <textarea
              value={data.shortDesc || ""}
              onChange={(e) => setData({ ...data, shortDesc: e.target.value })}
              placeholder="Short description..."
              className="w-full mt-2 text-zinc-600 outline-none placeholder-zinc-300 min-h-[80px]"
            />
          </Card>

          <Card>
            <div className="font-bold mb-3">Detailed Description</div>
            <textarea
              value={data.longDesc || ""}
              onChange={(e) => setData({ ...data, longDesc: e.target.value })}
              placeholder="Detailed service description..."
              className="w-full min-h-[300px] outline-none"
            />
          </Card>

          <Card>
            <div className="font-bold mb-3">Gallery</div>
            <div className="space-y-2">
              {data.gallery?.map((url, i) => (
                <div key={i} className="flex gap-2">
                  <input
                    value={url}
                    onChange={(e) => {
                      const gallery = [...(data.gallery || [])];
                      gallery[i] = e.target.value;
                      setData({ ...data, gallery });
                    }}
                    placeholder="Image URL"
                    className="flex-1 input"
                  />
                  <button onClick={() => removeGalleryImage(i)} className="text-red-600 text-sm hover:underline">Remove</button>
                </div>
              ))}
              <div className="flex gap-2">
                <input
                  value={newGalleryUrl}
                  onChange={(e) => setNewGalleryUrl(e.target.value)}
                  placeholder="Add new image URL"
                  className="flex-1 input"
                />
                <button onClick={addGalleryImage} className="text-sm text-black font-bold hover:underline">Add</button>
              </div>
            </div>
          </Card>

          <Card>
            <div className="font-bold mb-3">Tags</div>
            <div className="flex flex-wrap gap-2 mb-2">
              {data.tags?.map((tag, i) => (
                <span key={i} className="bg-zinc-100 px-3 py-1 rounded text-sm flex items-center gap-1">
                  {tag}
                  <button onClick={() => removeTag(i)} className="text-zinc-500 hover:text-red-600">&times;</button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                placeholder="Add tag..."
                className="flex-1 input"
              />
              <button onClick={addTag} className="text-sm text-black font-bold hover:underline">Add</button>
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
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Icon (emoji or URL)</div>
                <input value={data.icon || ""} onChange={(e) => setData({ ...data, icon: e.target.value })} className="input" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Price</div>
                <input type="number" value={data.price || ""} onChange={(e) => setData({ ...data, price: Number(e.target.value) })} className="input" placeholder="₹" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Order</div>
                <input type="number" value={data.order} onChange={(e) => setData({ ...data, order: Number(e.target.value) })} className="input" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Status</div>
                <select value={data.status} onChange={(e) => setData({ ...data, status: e.target.value as Service["status"] })} className="input">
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
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1">Keywords</div>
                <input
                  value={data.seo?.keywords || ""}
                  onChange={(e) => setData({ ...data, seo: { ...data.seo, keywords: e.target.value } })}
                  className="input"
                  placeholder="comma separated"
                />
              </div>
            </div>
          </Card>

          <Card>
            <div className="font-bold mb-3">Quick Actions</div>
            <div className="space-y-2 text-sm">
              <a href={`/services/${data.slug}`} target="_blank" rel="noopener noreferrer" className="block text-black font-bold hover:underline">
                View Live Page →
              </a>
              <NextLink href="/admin/services" className="block text-zinc-500 hover:text-black">
                Manage Categories →
              </NextLink>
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
