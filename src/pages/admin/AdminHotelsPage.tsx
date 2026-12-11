import { useEffect, useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import type { HotelUnit } from '../../types';
import { validateHotelInput, type ValidationErrors } from '../../lib/validation';
import { ImageField } from '../../components/ImageField';
import { SafeImage } from '../../components/SafeImage';
import { adminFetch } from '../../lib/authClient';

interface AdminHotelsPageProps {
  onDataChanged: () => void;
}

const emptyHotel = {
  name: '',
  brand: 'Atria Hotels',
  city: '',
  shortDescription: '',
  description: '',
  address: '',
  phone: '',
  image: '/images/hotel-atria-gading-serpong.jpg',
};

export function AdminHotelsPage({ onDataChanged }: AdminHotelsPageProps) {
  const [hotels, setHotels] = useState<HotelUnit[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyHotel);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<HotelUnit | null>(null);
  const [toast, setToast] = useState('');

  async function loadHotels() {
    setLoading(true);
    try {
      const res = await adminFetch('/api/admin/hotels');
      if (res.ok) {
        const data = await res.json();
        setHotels(data.hotels || []);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadHotels();
  }, []);

  function openCreate() {
    setEditingId(null);
    setForm(emptyHotel);
    setErrors({});
    setModalOpen(true);
  }

  function openEdit(hotel: HotelUnit) {
    setEditingId(hotel.id);
    setForm({
      name: hotel.name,
      brand: hotel.brand,
      city: hotel.city,
      shortDescription: hotel.shortDescription,
      description: hotel.description,
      address: hotel.address,
      phone: hotel.phone,
      image: hotel.image,
    });
    setErrors({});
    setModalOpen(true);
  }

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    const check = validateHotelInput(form);
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    setSaving(true);
    try {
      const url = editingId ? `/api/admin/hotels/${editingId}` : '/api/admin/hotels';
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
      setToast(data.message || 'Data unit hotel tersimpan.');
      await loadHotels();
      onDataChanged();
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    const res = await adminFetch(`/api/admin/hotels/${deleteTarget.id}`, {
      method: 'DELETE',
    });
    if (res.ok) {
      setToast(`Unit "${deleteTarget.name}" berhasil dihapus.`);
      setDeleteTarget(null);
      await loadHotels();
      onDataChanged();
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Kelola Unit Hotel
          </h2>
          <p className="text-xs text-slate-500">
            Tambah, ubah, atau hapus unit hotel dalam jaringan Parador Hotels.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-wide bg-[#16181c] text-white rounded hover:bg-slate-800 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Unit Hotel</span>
        </button>
      </div>

      {toast && (
        <div
          role="status"
          className="p-3 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center justify-between"
        >
          <span>{toast}</span>
          <button
            type="button"
            onClick={() => setToast('')}
            aria-label="Tutup notifikasi"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase text-slate-600">
                <th className="py-3 px-4">Foto</th>
                <th className="py-3 px-4">Nama Unit Hotel</th>
                <th className="py-3 px-4">Merek</th>
                <th className="py-3 px-4">Kota</th>
                <th className="py-3 px-4">Telepon</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-xs text-slate-500">
                    Memuat data unit hotel...
                  </td>
                </tr>
              ) : hotels.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-xs text-slate-500">
                    Belum ada unit hotel terdaftar.
                  </td>
                </tr>
              ) : (
                hotels.map((hotel) => (
                  <tr key={hotel.id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-4">
                      <div className="w-16 h-11 rounded overflow-hidden border border-slate-200 bg-slate-100">
                        <SafeImage
                          src={hotel.image}
                          alt={hotel.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="py-2.5 px-4 font-semibold text-slate-900">
                      {hotel.name}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">
                      {hotel.brand}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">
                      {hotel.city}
                    </td>
                    <td className="py-2.5 px-4 text-xs font-mono text-slate-600">
                      {hotel.phone}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(hotel)}
                          aria-label={`Edit ${hotel.name}`}
                          className="p-1.5 rounded border border-slate-300 text-slate-700 hover:bg-slate-100"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(hotel)}
                          aria-label={`Hapus ${hotel.name}`}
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
          aria-label={editingId ? 'Ubah Unit Hotel' : 'Tambah Unit Hotel'}
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-lg max-w-xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200">
              <h3 className="text-base font-bold text-slate-900">
                {editingId ? 'Ubah Unit Hotel' : 'Tambah Unit Hotel'}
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
                    htmlFor="hotel-name"
                    className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                  >
                    Nama Unit Hotel
                  </label>
                  <input
                    id="hotel-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="hotel-brand"
                    className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                  >
                    Merek Hotel
                  </label>
                  <select
                    id="hotel-brand"
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                  >
                    <option value="Atria Hotels">Atria Hotels</option>
                    <option value="Atria Residences">Atria Residences</option>
                    <option value="Vega Hotel">Vega Hotel</option>
                    <option value="Fame Hotels">Fame Hotels</option>
                    <option value="Starlet Hotels">Starlet Hotels</option>
                  </select>
                  {errors.brand && (
                    <p className="text-xs text-red-600 mt-1">{errors.brand}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="hotel-city"
                    className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                  >
                    Kota / Lokasi
                  </label>
                  <input
                    id="hotel-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    placeholder="Contoh: Tangerang, Banten"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                  {errors.city && (
                    <p className="text-xs text-red-600 mt-1">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="hotel-phone"
                    className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                  >
                    Telepon Hotel
                  </label>
                  <input
                    id="hotel-phone"
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="(021) 5421 7000"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="hotel-address"
                  className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                >
                  Alamat Lengkap
                </label>
                <input
                  id="hotel-address"
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
                {errors.address && (
                  <p className="text-xs text-red-600 mt-1">{errors.address}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="hotel-short"
                  className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                >
                  Deskripsi Singkat
                </label>
                <input
                  id="hotel-short"
                  type="text"
                  value={form.shortDescription}
                  onChange={(e) =>
                    setForm({ ...form, shortDescription: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
                {errors.shortDescription && (
                  <p className="text-xs text-red-600 mt-1">
                    {errors.shortDescription}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="hotel-desc"
                  className="block text-xs font-semibold uppercase text-slate-700 mb-1"
                >
                  Deskripsi Lengkap
                </label>
                <textarea
                  id="hotel-desc"
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
                />
              </div>

              <ImageField
                id="hotel-image"
                label="Foto Gedung Hotel"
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

      {/* Delete Confirmation */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi Hapus Unit Hotel"
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
        >
          <div className="bg-white rounded-lg max-w-sm w-full p-6 border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-2">
              Hapus Unit Hotel?
            </h3>
            <p className="text-xs text-slate-600 mb-5">
              Anda yakin ingin menghapus <strong>{deleteTarget.name}</strong>? Tindakan ini tidak dapat dibatalkan.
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
