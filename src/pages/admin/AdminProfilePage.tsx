import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Save } from 'lucide-react';
import type { CompanyProfile } from '../../types';
import { validateProfileInput, type ValidationErrors } from '../../lib/validation';
import { ImageField } from '../../components/ImageField';
import { adminFetch } from '../../lib/authClient';

interface AdminProfilePageProps {
  onUpdated: (profile: CompanyProfile) => void;
}

export function AdminProfilePage({ onUpdated }: AdminProfilePageProps) {
  const [form, setForm] = useState<CompanyProfile | null>(null);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    adminFetch('/api/admin/profile')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.profile) setForm(data.profile);
      });
  }, []);

  if (!form) {
    return (
      <div className="h-64 bg-white border border-slate-200 rounded-lg animate-pulse" />
    );
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form) return;
    setStatusMsg('');

    const check = validateProfileInput(form);
    if (!check.valid) {
      setErrors(check.errors);
      return;
    }

    setErrors({});
    setSaving(true);
    try {
      const res = await adminFetch('/api/admin/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrors(data.errors || {});
        return;
      }
      setForm(data.profile);
      onUpdated(data.profile);
      setStatusMsg(data.message || 'Profil perusahaan berhasil disimpan.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 rounded-lg p-6 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Pengaturan Profil Perusahaan
          </h2>
          <p className="text-xs text-slate-500">
            Perubahan di halaman ini langsung memperbarui halaman Home, About Us, dan Contact Us.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wide bg-[#16181c] text-white rounded hover:bg-slate-800 disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? 'Menyimpan...' : 'Simpan Profil'}</span>
        </button>
      </div>

      {statusMsg && (
        <div
          role="status"
          className="p-3.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>{statusMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="prof-name"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Nama Perusahaan
          </label>
          <input
            id="prof-name"
            type="text"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
          />
          {errors.companyName && (
            <p className="text-xs text-red-600 mt-1">{errors.companyName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="prof-brand"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Brand Mark Header
          </label>
          <input
            id="prof-brand"
            type="text"
            value={form.brandMark}
            onChange={(e) => setForm({ ...form, brandMark: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
          />
        </div>

        <div>
          <label
            htmlFor="prof-hero-title"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Judul Utama Hero
          </label>
          <input
            id="prof-hero-title"
            type="text"
            value={form.heroTitle}
            onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
          />
          {errors.heroTitle && (
            <p className="text-xs text-red-600 mt-1">{errors.heroTitle}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="prof-hero-tag"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Tagline Hero
          </label>
          <input
            id="prof-hero-tag"
            type="text"
            value={form.heroTagline}
            onChange={(e) => setForm({ ...form, heroTagline: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="prof-hero-desc"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
        >
          Deskripsi Hero
        </label>
        <textarea
          id="prof-hero-desc"
          rows={2}
          value={form.heroDescription}
          onChange={(e) => setForm({ ...form, heroDescription: e.target.value })}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
        />
        {errors.heroDescription && (
          <p className="text-xs text-red-600 mt-1">{errors.heroDescription}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-slate-100">
        <ImageField
          id="prof-hero-img"
          label="Gambar Banner Hero"
          value={form.heroImage}
          onChange={(url) => setForm({ ...form, heroImage: url })}
        />
        <ImageField
          id="prof-about-img"
          label="Gambar Tentang Kami"
          value={form.aboutImage}
          onChange={(url) => setForm({ ...form, aboutImage: url })}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-slate-100">
        <div>
          <label
            htmlFor="prof-about-title"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Judul Tentang Kami
          </label>
          <input
            id="prof-about-title"
            type="text"
            value={form.aboutTitle}
            onChange={(e) => setForm({ ...form, aboutTitle: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
          />
          {errors.aboutTitle && (
            <p className="text-xs text-red-600 mt-1">{errors.aboutTitle}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="prof-exp"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Angka Pengalaman
          </label>
          <input
            id="prof-exp"
            type="text"
            value={form.aboutExperienceYears}
            onChange={(e) =>
              setForm({ ...form, aboutExperienceYears: e.target.value })
            }
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="prof-about-desc"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
        >
          Sejarah &amp; Deskripsi Perusahaan
        </label>
        <textarea
          id="prof-about-desc"
          rows={4}
          value={form.aboutDescription}
          onChange={(e) => setForm({ ...form, aboutDescription: e.target.value })}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
        />
        {errors.aboutDescription && (
          <p className="text-xs text-red-600 mt-1">{errors.aboutDescription}</p>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="prof-vision"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Visi Perusahaan
          </label>
          <textarea
            id="prof-vision"
            rows={4}
            value={form.vision}
            onChange={(e) => setForm({ ...form, vision: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
          />
          {errors.vision && (
            <p className="text-xs text-red-600 mt-1">{errors.vision}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="prof-mission"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Misi Perusahaan (pisahkan per baris)
          </label>
          <textarea
            id="prof-mission"
            rows={4}
            value={form.mission}
            onChange={(e) => setForm({ ...form, mission: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
          />
          {errors.mission && (
            <p className="text-xs text-red-600 mt-1">{errors.mission}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-slate-100">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Statistik Properti
          </label>
          <input
            type="text"
            value={form.statHotels}
            onChange={(e) => setForm({ ...form, statHotels: e.target.value })}
            className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Statistik Ruang Rapat
          </label>
          <input
            type="text"
            value={form.statMeetingRooms}
            onChange={(e) => setForm({ ...form, statMeetingRooms: e.target.value })}
            className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Statistik Pax Maksimal
          </label>
          <input
            type="text"
            value={form.statMaxPax}
            onChange={(e) => setForm({ ...form, statMaxPax: e.target.value })}
            className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Statistik Tamu Puas
          </label>
          <input
            type="text"
            value={form.statGuests}
            onChange={(e) => setForm({ ...form, statGuests: e.target.value })}
            className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-md"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-slate-100">
        <div>
          <label
            htmlFor="prof-address"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Alamat Kantor Pusat
          </label>
          <input
            id="prof-address"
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
            htmlFor="prof-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Telepon &amp; WhatsApp
          </label>
          <input
            id="prof-phone"
            type="text"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
          />
          {errors.phone && (
            <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="prof-email"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Email Resmi
          </label>
          <input
            id="prof-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
          />
          {errors.email && (
            <p className="text-xs text-red-600 mt-1">{errors.email}</p>
          )}
        </div>
        <div>
          <label
            htmlFor="prof-hours"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Jam Operasional Layanan
          </label>
          <input
            id="prof-hours"
            type="text"
            value={form.operatingHours}
            onChange={(e) => setForm({ ...form, operatingHours: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md"
          />
        </div>
      </div>
    </form>
  );
}
