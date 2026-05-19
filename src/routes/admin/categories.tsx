import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PlusCircle, Edit, Trash2, X } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Field, inputCls } from "@/components/admin/ui";
import { getCategories } from "@/lib/db";
import { requireAdminAuth } from "@/lib/auth";

export const Route = createFileRoute("/admin/categories")({
  beforeLoad: () => requireAdminAuth(),
  loader: async () => {
    const cats = await getCategories();
    return { categories: cats ?? [] };
  },
  head: () => ({ meta: [{ title: "Categories — Admin" }, { name: "robots", content: "noindex" }] }),
  component: CategoriesPage,
});

function CategoriesPage() {
  const { categories: initialCategories } = Route.useLoaderData();
  const [editing, setEditing] = useState<any | "new" | null>(null);

  return (
    <AdminLayout
      title="Categories"
      actions={
        <button onClick={() => setEditing("new")} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
          <PlusCircle className="h-4 w-4" /> Add Category
        </button>
      }
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {initialCategories.map((c: any) => (
          <div key={c.id} className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-md transition">
            {c.image_url && <img src={c.image_url} alt="" className="w-full h-32 object-cover" />}
            <div className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-slate-900">{c.name}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">/{c.slug}</p>
                </div>
              </div>
              <p className="mt-3 text-sm text-slate-600 line-clamp-2">{c.description}</p>
              <div className="mt-4 flex gap-2">
                <button onClick={() => setEditing(c)} className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-700"><Edit className="h-3.5 w-3.5" /> Edit</button>
                <button className="inline-flex items-center gap-1 text-xs font-medium text-red-500 hover:text-red-600 ml-auto"><Trash2 className="h-3.5 w-3.5" /> Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editing && <CategoryDrawer category={editing === "new" ? null : editing} onClose={() => setEditing(null)} />}
    </AdminLayout>
  );
}

function CategoryDrawer({ category, onClose }: { category: any | null; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-slate-900/50" onClick={onClose} />
      <div className="w-full max-w-md bg-white border-l border-slate-200 shadow-xl flex flex-col">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-serif text-lg font-semibold">{category ? "Edit Category" : "New Category"}</h2>
          <button onClick={onClose}><X className="h-5 w-5 text-slate-500" /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <Field label="Name" required><input className={inputCls} defaultValue={category?.name ?? ""} /></Field>
          <Field label="Slug" required><input className={inputCls} defaultValue={category?.slug ?? ""} /></Field>
          <Field label="Description"><textarea rows={4} className={inputCls} defaultValue={category?.description ?? ""} /></Field>
          <Field label="Cover Image"><input className={inputCls} placeholder="Image URL" defaultValue={category?.image ?? ""} /></Field>
        </div>
        <div className="px-6 py-4 border-t border-slate-200 flex gap-2">
          <button onClick={onClose} className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-50">Cancel</button>
          <button onClick={onClose} className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">Save</button>
        </div>
      </div>
    </div>
  );
}
