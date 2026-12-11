import { useEffect, useState } from 'react';
import {
  Briefcase,
  Building2,
  FileSpreadsheet,
  FileText,
  Images,
  Mail,
  SlidersHorizontal,
} from 'lucide-react';
import type { Article, ContactMessage, DashboardSummary } from '../../types';
import { adminFetch } from '../../lib/authClient';

interface AdminDashboardPageProps {
  onNavigate: (path: string) => void;
}

export function AdminDashboardPage({ onNavigate }: AdminDashboardPageProps) {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [recentArticles, setRecentArticles] = useState<Article[]>([]);
  const [recentMessages, setRecentMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminFetch('/api/admin/dashboard')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          setSummary(data.summary);
          setRecentArticles(data.recentArticles || []);
          setRecentMessages(data.recentMessages || []);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading || !summary) {
    return (
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {[1, 2, 3, 4, 5].map((n) => (
          <div
            key={n}
            className="h-28 bg-white border border-slate-200 rounded-lg animate-pulse"
          />
        ))}
      </div>
    );
  }

  const statCards = [
    {
      label: 'Unit Hotel',
      value: summary.totalHotels,
      sub: 'Properti aktif',
      path: '/admin/hotels',
      icon: Building2,
    },
    {
      label: 'Produk & Layanan',
      value: summary.totalServices,
      sub: 'Paket MICE & Venue',
      path: '/admin/services',
      icon: Briefcase,
    },
    {
      label: 'Artikel & Berita',
      value: summary.totalArticles,
      sub: `${summary.publishedArticles} diterbitkan`,
      path: '/admin/articles',
      icon: FileText,
    },
    {
      label: 'Galeri Foto',
      value: summary.totalGallery,
      sub: 'Dokumentasi visual',
      path: '/admin/gallery',
      icon: Images,
    },
    {
      label: 'Pesan Masuk',
      value: summary.totalMessages,
      sub: `${summary.unreadMessages} belum dibaca`,
      path: '/admin/messages',
      icon: Mail,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => onNavigate(card.path)}
              className="text-left bg-white border border-slate-200 rounded-lg p-5 hover:border-slate-400 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {card.label}
                </span>
                <Icon className="w-4 h-4 text-slate-400" />
              </div>
              <p className="text-3xl font-bold text-slate-900 tabular-nums mb-1">
                {card.value}
              </p>
              <p className="text-xs text-slate-500">{card.sub}</p>
            </button>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-white border border-slate-200 rounded-lg p-5">
        <h2 className="text-sm font-bold text-slate-900 mb-3">
          Menu Pengelolaan Sistem
        </h2>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onNavigate('/admin/profile')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-slate-300 rounded hover:bg-slate-50"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Kelola Profil Perusahaan</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/admin/services')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-slate-300 rounded hover:bg-slate-50"
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Kelola Produk &amp; Layanan</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/admin/articles')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-slate-300 rounded hover:bg-slate-50"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Kelola Artikel &amp; Berita</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/admin/gallery')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-slate-300 rounded hover:bg-slate-50"
          >
            <Images className="w-3.5 h-3.5" />
            <span>Kelola Galeri</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/admin/reports')}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#16181c] text-white rounded hover:bg-slate-800"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span>Cetak Laporan PDF</span>
          </button>
        </div>
      </div>

      {/* Recent Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">
              Artikel &amp; Berita Terbaru
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/admin/articles')}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              Lihat Semua
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {recentArticles.map((art) => (
              <div key={art.id} className="px-5 py-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">
                    {art.title}
                  </p>
                  <p className="text-xs text-slate-500">
                    {art.category} · <span className="font-mono">{art.publishedAt}</span>
                  </p>
                </div>
                <span className="text-xs font-medium text-slate-600 shrink-0">
                  {art.status === 'published' ? 'Terbit' : 'Draft'}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
          <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">
              Permintaan Penawaran Terbaru
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/admin/messages')}
              className="text-xs font-semibold text-slate-600 hover:text-slate-900"
            >
              Lihat Semua
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {recentMessages.map((msg) => (
              <div key={msg.id} className="px-5 py-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">
                    {msg.fullName} — {msg.subject}
                  </p>
                  <p className="text-xs text-slate-500 truncate">{msg.message}</p>
                </div>
                <span className="text-xs font-medium text-slate-600 shrink-0">
                  {msg.status === 'unread' ? 'Baru' : msg.status === 'replied' ? 'Dibalas' : 'Dibaca'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
