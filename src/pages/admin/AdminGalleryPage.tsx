import { useEffect, useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import type { GalleryItem, HotelUnit } from '../../types';
import { validateGalleryInput, type ValidationErrors } from '../../lib/validation';
import { ImageField } from '../../components/ImageField';
import { SafeImage } from '../../components/SafeImage';
import { adminFetch } from '../../lib/authClient';

interface AdminGalleryPageProps {
  onDataChanged: () => void;
}

const emptyGallery = {
  title: '',
  category: 'Ballroom & Venue',
  hotelId: '',
  caption: '',
  image: '/images/ballroom-cover.jpg',
};

export function AdminGalleryPage({ onDataChanged }: AdminGalleryPageProps) {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [hotels, setHotels] = useState<HotelUnit[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyGallery);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<GalleryItem | null>(null);
  const [toast, setToast] = useState('');

  async function loadGallery() {
    setLoading(true);
    try {
      const res = await adminFetch('/api/admin/gallery');
      if (res.ok) {
        const data = await res.json();
        setItems(data.gallery || []);
        setHotels(data.hotels || []);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadGallery();
  }, []);

  function openCreate() {
    setEditingId(null);
    setForm(emptyGallery);
    setErrors({});
    setModalOpen(true);
  }

  function openEdit(item: GalleryItem) {
    setEditingId(item.id);
    setForm({
      title: item.title,
      category: item.category,
      hotelId: item.hotelId ? String(item.hotelId) : '',
      caption: item.caption,
      image: item.image,
    });
    setErrors({});
    setModalOpen(true);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    const check = validateGalleryInput(form);
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    setSaving(true);
    try {
      const url = editingId
        ? `/api/admin/gallery/${editingId}`
        : '/api/admin/gallery';
      const method = editingId ? 'PUT' : 'POST';
      const res = await adminFetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          hotelId: form.hotelId ? Number(form.hotelId) : null,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.errors || {});
        return;
      }
      setModalOpen(false);
      setToast(data.message || 'Foto galeri berhasil disimpan.');
      await loadGallery();
      onDataChanged();
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const res = await adminFetch(`/api/admin/gallery/${deleteTarget.id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setToast(`Foto "${deleteTarget.title}" berhasil dihapus.`);
      setDeleteTarget(null);
      await loadGallery();
      onDataChanged();
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Kelola Galeri Foto
          </h2>
          <p className="text-xs text-slate-500">
            Unggah dan atur dokumentasi fasilitas hotel, ballroom, dan acara.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wide bg-[#16181c] text-white rounded hover:bg-slate-800 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Foto Galeri</span>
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

      {loading ? (
        <div className="h-48 bg-white border border-slate-200 rounded-lg animate-pulse" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] bg-slate-100">
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <p className="text-xs text-slate-500 mb-1">{item.category}</p>
                <h3 className="text-sm font-bold text-slate-900 mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 flex-1 mb-3 line-clamp-2">
                  {item.caption}
                </p>
                <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => openEdit(item)}
                    aria-label={`Edit ${item.title}`}
                    className="p-1.5 rounded border border-slate-300 text-slate-700 hover:bg-slate-100"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    aria-label={`Hapus ${item.title}`}
                    className="p-1.5 rounded border border-red-200 text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingId ? 'Ubah Foto Galeri' : 'Tambah Foto Galeri'}
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-lg max-w-xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
              <h3 className="text-base font-bold text-slate-900">
                {editingId ? 'Ubah Foto Galeri' : 'Tambah Foto Galeri'}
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
                  htmlFor="gal-title"
                  className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                >
                  Judul Foto
                </label>
                <input
                  id="gal-title"
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
                {errors.title && (
                  <p className="text-xs text-red-600 mt-1">{errors.title}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="gal-cat"
                    className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                  >
                    Kategori
                  </label>
                  <select
                    id="gal-cat"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                  >
                    <option value="Arsitektur & Properti">Arsitektur &amp; Properti</option>
                    <option value="Ballroom & Venue">Ballroom &amp; Venue</option>
                    <option value="Ruang Rapat">Ruang Rapat</option>
                    <option value="Konferensi">Konferensi</option>
                    <option value="Acara & Gathering">Acara &amp; Gathering</option>
                    <option value="Fasilitas">Fasilitas</option>
                    <option value="Aktivitas Keluarga">Aktivitas Keluarga</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="gal-hotel"
                    className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                  >
                    Unit Hotel (Opsional)
                  </label>
                  <select
                    id="gal-hotel"
                    value={form.hotelId}
                    onChange={(e) => setForm({ ...form, hotelId: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                  >
                    <option value="">Umum / Korporat</option>
                    {hotels.map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="gal-caption"
                  className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                >
                  Keterangan Foto
                </label>
                <textarea
                  id="gal-caption"
                  rows={2}
                  value={form.caption}
                  onChange={(e) => setForm({ ...form, caption: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
                {errors.caption && (
                  <p className="text-xs text-red-600 mt-1">{errors.caption}</p>
                )}
              </div>

              <ImageField
                id="gal-image"
                label="File Gambar Galeri"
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
                  {saving ? 'Menyimpan...' : 'Simpan Foto'}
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
          aria-label="Konfirmasi Hapus Foto Galeri"
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-lg max-w-sm w-full p-6 border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-2">
              Hapus Foto Galeri?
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
