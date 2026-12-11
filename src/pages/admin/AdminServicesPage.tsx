import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import type { HotelUnit, ServiceCategory, ServicePackage } from '../../types';
import {
  formatRupiah,
  validateServiceInput,
  type ValidationErrors,
} from '../../lib/validation';
import { ImageField } from '../../components/ImageField';
import { SafeImage } from '../../components/SafeImage';
import { adminFetch } from '../../lib/authClient';

interface AdminServicesPageProps {
  onDataChanged: () => void;
}

const CATEGORIES: ServiceCategory[] = [
  'Paket Rapat',
  'Venue',
  'Gathering',
  'Perayaan',
  'Kids Activity',
];

const emptyService = {
  hotelId: 2,
  title: '',
  category: 'Paket Rapat' as ServiceCategory,
  capacityPax: 100,
  priceStart: 350000,
  summary: '',
  description: '',
  facilities: 'Ruang Rapat Ber-AC\nCoffee Break & Makan Siang\nProyektor HD & Sound System',
  image: '/images/pkg-meeting-room.jpg',
  isFeatured: false,
};

export function AdminServicesPage({ onDataChanged }: AdminServicesPageProps) {
  const [services, setServices] = useState<ServicePackage[]>([]);
  const [hotels, setHotels] = useState<HotelUnit[]>([]);
  const [filterCat, setFilterCat] = useState('Semua');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyService);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ServicePackage | null>(null);
  const [toast, setToast] = useState('');

  async function loadData() {
    setLoading(true);
    try {
      const res = await adminFetch('/api/admin/services');
      if (res.ok) {
        const data = await res.json();
        setServices(data.services || []);
        setHotels(data.hotels || []);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  const hotelMap = useMemo(
    () => new Map(hotels.map((h) => [h.id, h.name])),
    [hotels]
  );

  const visibleServices = useMemo(() => {
    if (filterCat === 'Semua') return services;
    return services.filter((s) => s.category === filterCat);
  }, [services, filterCat]);

  function openCreate() {
    setEditingId(null);
    setForm({
      ...emptyService,
      hotelId: hotels[0]?.id || 2,
    });
    setErrors({});
    setModalOpen(true);
  }

  function openEdit(item: ServicePackage) {
    setEditingId(item.id);
    setForm({
      hotelId: item.hotelId,
      title: item.title,
      category: item.category,
      capacityPax: item.capacityPax,
      priceStart: item.priceStart,
      summary: item.summary,
      description: item.description,
      facilities: item.facilities.join('\n'),
      image: item.image,
      isFeatured: item.isFeatured,
    });
    setErrors({});
    setModalOpen(true);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    const check = validateServiceInput(form);
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    setSaving(true);
    try {
      const url = editingId
        ? `/api/admin/services/${editingId}`
        : '/api/admin/services';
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
      setToast(data.message || 'Produk & layanan tersimpan.');
      await loadData();
      onDataChanged();
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const res = await adminFetch(`/api/admin/services/${deleteTarget.id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setToast(`Paket "${deleteTarget.title}" berhasil dihapus.`);
      setDeleteTarget(null);
      await loadData();
      onDataChanged();
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Kelola Produk &amp; Layanan MICE
          </h2>
          <p className="text-xs text-slate-500">
            Paket rapat, grand ballroom, gathering, perayaan, dan aktivitas di setiap unit hotel.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wide bg-[#16181c] text-white rounded hover:bg-slate-800 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Produk / Layanan</span>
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

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg w-fit">
        {['Semua', ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilterCat(cat)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
              filterCat === cat
                ? 'bg-slate-900 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-600">
                <th className="py-3 px-4">Foto</th>
                <th className="py-3 px-4">Nama Paket / Venue</th>
                <th className="py-3 px-4">Unit Hotel</th>
                <th className="py-3 px-4">Kategori</th>
                <th className="py-3 px-4 text-right">Pax</th>
                <th className="py-3 px-4 text-right">Harga Mulai</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-xs text-slate-500">
                    Memuat data layanan...
                  </td>
                </tr>
              ) : visibleServices.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-xs text-slate-500">
                    Belum ada produk atau layanan untuk kategori ini.
                  </td>
                </tr>
              ) : (
                visibleServices.map((svc) => (
                  <tr key={svc.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-4">
                      <div className="w-16 h-11 rounded overflow-hidden border border-slate-200 bg-slate-100">
                        <SafeImage
                          src={svc.image}
                          alt={svc.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-slate-900">
                      {svc.title}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">
                      {hotelMap.get(svc.hotelId) || '-'}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">
                      {svc.category}
                    </td>
                    <td className="py-2.5 px-4 text-xs font-mono tabular-nums text-right text-slate-700">
                      {svc.capacityPax}
                    </td>
                    <td className="py-2.5 px-4 text-xs font-mono tabular-nums text-right text-slate-900 font-medium">
                      {formatRupiah(svc.priceStart)}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(svc)}
                          aria-label={`Edit ${svc.title}`}
                          className="p-1.5 rounded border border-slate-300 text-slate-700 hover:bg-slate-100"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(svc)}
                          aria-label={`Hapus ${svc.title}`}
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

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={editingId ? 'Ubah Produk & Layanan' : 'Tambah Produk & Layanan'}
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
              <h3 className="text-base font-bold text-slate-900">
                {editingId ? 'Ubah Produk & Layanan' : 'Tambah Produk & Layanan'}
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
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="svc-title"
                    className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                  >
                    Nama Paket / Venue
                  </label>
                  <input
                    id="svc-title"
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                  {errors.title && (
                    <p className="text-xs text-red-600 mt-1">{errors.title}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="svc-hotel"
                    className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                  >
                    Unit Hotel
                  </label>
                  <select
                    id="svc-hotel"
                    value={form.hotelId}
                    onChange={(e) =>
                      setForm({ ...form, hotelId: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                  >
                    {hotels.map((h) => (
                      <option key={h.id} value={h.id}>
                        {h.name}
                      </option>
                    ))}
                  </select>
                  {errors.hotelId && (
                    <p className="text-xs text-red-600 mt-1">{errors.hotelId}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="svc-category"
                    className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                  >
                    Kategori
                  </label>
                  <select
                    id="svc-category"
                    value={form.category}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        category: e.target.value as ServiceCategory,
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p className="text-xs text-red-600 mt-1">{errors.category}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="svc-pax"
                    className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                  >
                    Kapasitas (Pax)
                  </label>
                  <input
                    id="svc-pax"
                    type="number"
                    min={1}
                    value={form.capacityPax}
                    onChange={(e) =>
                      setForm({ ...form, capacityPax: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md"
                  />
                  {errors.capacityPax && (
                    <p className="text-xs text-red-600 mt-1">{errors.capacityPax}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="svc-price"
                    className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                  >
                    Harga Mulai (Rp)
                  </label>
                  <input
                    id="svc-price"
                    type="number"
                    min={0}
                    step={5000}
                    value={form.priceStart}
                    onChange={(e) =>
                      setForm({ ...form, priceStart: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md"
                  />
                  {errors.priceStart && (
                    <p className="text-xs text-red-600 mt-1">{errors.priceStart}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="svc-summary"
                  className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                >
                  Ringkasan Singkat
                </label>
                <input
                  id="svc-summary"
                  type="text"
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
                  htmlFor="svc-desc"
                  className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                >
                  Deskripsi Lengkap
                </label>
                <textarea
                  id="svc-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
                {errors.description && (
                  <p className="text-xs text-red-600 mt-1">{errors.description}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="svc-fac"
                  className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                >
                  Daftar Fasilitas (1 per baris)
                </label>
                <textarea
                  id="svc-fac"
                  rows={3}
                  value={form.facilities}
                  onChange={(e) =>
                    setForm({ ...form, facilities: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>

              <ImageField
                id="svc-image"
                label="Gambar Paket / Venue"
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
                  {saving ? 'Menyimpan...' : 'Simpan Data'}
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
          aria-label="Konfirmasi Hapus Paket"
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-lg max-w-sm w-full p-6 border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-2">
              Hapus Produk / Layanan?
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
