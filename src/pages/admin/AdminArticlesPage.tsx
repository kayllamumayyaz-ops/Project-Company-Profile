import { useEffect, useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import type { Article } from '../../types';
import { validateArticleInput, type ValidationErrors } from '../../lib/validation';
import { ImageField } from '../../components/ImageField';
import { SafeImage } from '../../components/SafeImage';
import { adminFetch } from '../../lib/authClient';

interface AdminArticlesPageProps {
  onDataChanged: () => void;
}

const emptyArticle = {
  title: '',
  category: 'Berita Perusahaan',
  author: 'Tim Komunikasi Parador',
  summary: '',
  content: '',
  image: '/images/parador-aerial.jpeg',
  publishedAt: new Date().toISOString().slice(0, 10),
  status: 'published' as 'published' | 'draft',
};

export function AdminArticlesPage({ onDataChanged }: AdminArticlesPageProps) {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyArticle);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Article | null>(null);
  const [toast, setToast] = useState('');

  async function loadArticles() {
    setLoading(true);
    try {
      const res = await adminFetch('/api/admin/articles');
      if (res.ok) {
        const data = await res.json();
        setArticles(data.articles || []);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadArticles();
  }, []);

  function openCreate() {
    setEditingId(null);
    setForm({
      ...emptyArticle,
      publishedAt: new Date().toISOString().slice(0, 10),
    });
    setErrors({});
    setModalOpen(true);
  }

  function openEdit(item: Article) {
    setEditingId(item.id);
    setForm({
      title: item.title,
      category: item.category,
      author: item.author,
      summary: item.summary,
      content: item.content,
      image: item.image,
      publishedAt: item.publishedAt,
      status: item.status,
    });
    setErrors({});
    setModalOpen(true);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    const check = validateArticleInput(form);
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    setSaving(true);
    try {
      const url = editingId
        ? `/api/admin/articles/${editingId}`
        : '/api/admin/articles';
      const method = editingId ? 'PUT' : 'POST';
      const res = await adminFetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.errors || {});
        return;
      }
      setModalOpen(false);
      setToast(data.message || 'Artikel berhasil disimpan.');
      await loadArticles();
      onDataChanged();
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const res = await adminFetch(`/api/admin/articles/${deleteTarget.id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setToast(`Artikel "${deleteTarget.title}" berhasil dihapus.`);
      setDeleteTarget(null);
      await loadArticles();
      onDataChanged();
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Kelola Artikel &amp; Berita
          </h2>
          <p className="text-xs text-slate-500">
            Publikasikan berita perusahaan, panduan acara MICE, dan informasi properti terbaru.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wide bg-[#16181c] text-white rounded hover:bg-slate-800 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Artikel</span>
        </button>
      </div>

      {toast && (
        <div
          role="status"
          className="p-3 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center justify-between"
        >
          <span>{toast}</span>
          <button type="button" onClick={() => setToast('')} aria-label="Tutup notifikasi">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-600">
                <th className="py-3 px-4">Sampul</th>
                <th className="py-3 px-4">Judul Artikel</th>
                <th className="py-3 px-4">Kategori</th>
                <th className="py-3 px-4">Tanggal</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-xs text-slate-500">
                    Memuat artikel...
                  </td>
                </tr>
              ) : articles.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-xs text-slate-500">
                    Belum ada artikel terdaftar.
                  </td>
                </tr>
              ) : (
                articles.map((art) => (
                  <tr key={art.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-4">
                      <div className="w-16 h-11 rounded overflow-hidden border border-slate-200 bg-slate-100">
                        <SafeImage
                          src={art.image}
                          alt={art.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-slate-900 max-w-xs">
                      <p className="truncate">{art.title}</p>
                      <p className="text-xs font-normal text-slate-500">
                        {art.author}
                      </p>
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">
                      {art.category}
                    </td>
                    <td className="py-2.5 px-4 text-xs font-mono text-slate-600">
                      {art.publishedAt}
                    </td>
                    <td className="py-2.5 px-4 text-xs font-medium">
                      <span
                        className={
                          art.status === 'published'
                            ? 'text-emerald-700'
                            : 'text-amber-700'
                        }
                      >
                        {art.status === 'published' ? 'Terbit' : 'Draft'}
                      </span>
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(art)}
                          aria-label={`Edit ${art.title}`}
                          className="p-1.5 rounded border border-slate-300 text-slate-700 hover:bg-slate-100"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(art)}
                          aria-label={`Hapus ${art.title}`}
                          className="p-1.5 rounded border border-red-200 text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingId ? 'Ubah Artikel' : 'Tambah Artikel'}
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
              <h3 className="text-base font-bold text-slate-900">
                {editingId ? 'Ubah Artikel & Berita' : 'Tambah Artikel & Berita'}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Tutup formulir"
                className="p-1 rounded hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="art-title"
                  className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                >
                  Judul Artikel
                </label>
                <input
                  id="art-title"
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
                {errors.title && (
                  <p className="text-xs text-red-600 mt-1">{errors.title}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="art-category"
                    className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                  >
                    Kategori
                  </label>
                  <select
                    id="art-category"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                  >
                    <option value="Berita Perusahaan">Berita Perusahaan</option>
                    <option value="Panduan Acara">Panduan Acara</option>
                    <option value="Hospitality">Hospitality</option>
                    <option value="Properti">Properti</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="art-author"
                    className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                  >
                    Penulis
                  </label>
                  <input
                    id="art-author"
                    type="text"
                    value={form.author}
                    onChange={(e) => setForm({ ...form, author: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                  {errors.author && (
                    <p className="text-xs text-red-600 mt-1">{errors.author}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="art-date"
                    className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                  >
                    Tanggal Terbit
                  </label>
                  <input
                    id="art-date"
                    type="date"
                    value={form.publishedAt}
                    onChange={(e) =>
                      setForm({ ...form, publishedAt: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md"
                  />
                  {errors.publishedAt && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.publishedAt}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="art-status"
                  className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                >
                  Status Publikasi
                </label>
                <select
                  id="art-status"
                  value={form.status}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      status: e.target.value as 'published' | 'draft',
                    })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                >
                  <option value="published">Terbit (Tampil di Website)</option>
                  <option value="draft">Draft (Disembunyikan)</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="art-summary"
                  className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                >
                  Ringkasan
                </label>
                <textarea
                  id="art-summary"
                  rows={2}
                  value={form.summary}
                  onChange={(e) => setForm({ ...form, summary: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
                {errors.summary && (
                  <p className="text-xs text-red-600 mt-1">{errors.summary}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="art-content"
                  className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                >
                  Isi Artikel Lengkap
                </label>
                <textarea
                  id="art-content"
                  rows={5}
                  value={form.content}
                  onChange={(e) => setForm({ ...form, content: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
                {errors.content && (
                  <p className="text-xs text-red-600 mt-1">{errors.content}</p>
                )}
              </div>

              <ImageField
                id="art-image"
                label="Gambar Sampul Artikel"
                value={form.image}
                onChange={(url) => setForm({ ...form, image: url })}
                error={errors.image}
              />

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold border border-slate-300 rounded text-slate-700"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 text-xs font-semibold uppercase bg-[#16181c] text-white rounded hover:bg-slate-800 disabled:opacity-60"
                >
                  {saving ? 'Menyimpan...' : 'Simpan Artikel'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi Hapus Artikel"
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-lg max-w-sm w-full p-6 border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-2">
              Hapus Artikel?
            </h3>
            <p className="text-xs text-slate-600 mb-5">
              Anda yakin ingin menghapus <strong>{deleteTarget.title}</strong>?
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-xs font-semibold border border-slate-300 rounded"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="px-4 py-2 text-xs font-semibold bg-red-600 text-white rounded hover:bg-red-700"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
