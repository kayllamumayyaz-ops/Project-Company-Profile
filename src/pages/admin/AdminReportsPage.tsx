import { useEffect, useMemo, useState } from 'react';
import { Download, Eye, FileText, X } from 'lucide-react';
import type {
  Article,
  ContactMessage,
  HotelUnit,
  ServicePackage,
} from '../../types';
import { formatRupiah } from '../../lib/validation';
import { adminFetch, getAdminToken } from '../../lib/authClient';

type ReportKind = 'services' | 'articles' | 'hotels' | 'messages';

export function AdminReportsPage() {
  const [reportType, setReportType] = useState<ReportKind>('services');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [services, setServices] = useState<ServicePackage[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [hotels, setHotels] = useState<HotelUnit[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [pdfPreviewUrl, setPdfPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      adminFetch('/api/admin/services').then((r) =>
        r.ok ? r.json() : { services: [], hotels: [] }
      ),
      adminFetch('/api/admin/articles').then((r) =>
        r.ok ? r.json() : { articles: [] }
      ),
      adminFetch('/api/admin/messages').then((r) =>
        r.ok ? r.json() : { messages: [] }
      ),
    ])
      .then(([svcData, artData, msgData]) => {
        setServices(svcData.services || []);
        setHotels(svcData.hotels || []);
        setArticles(artData.articles || []);
        setMessages(msgData.messages || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const hotelMap = useMemo(
    () => new Map(hotels.map((h) => [h.id, h.name])),
    [hotels]
  );

  const categoryOptions = useMemo(() => {
    if (reportType === 'services') {
      return ['all', ...Array.from(new Set(services.map((s) => s.category)))];
    }
    if (reportType === 'articles') {
      return ['all', ...Array.from(new Set(articles.map((a) => a.category)))];
    }
    return ['all'];
  }, [reportType, services, articles]);

  const filteredServices = useMemo(() => {
    if (categoryFilter === 'all') return services;
    return services.filter((s) => s.category === categoryFilter);
  }, [services, categoryFilter]);

  const filteredArticles = useMemo(() => {
    if (categoryFilter === 'all') return articles;
    return articles.filter((a) => a.category === categoryFilter);
  }, [articles, categoryFilter]);

  const token = getAdminToken();
  const tokenQuery = token ? `&token=${encodeURIComponent(token)}` : '';
  const downloadUrl = `/api/admin/reports/pdf?type=${reportType}&category=${encodeURIComponent(
    categoryFilter
  )}${tokenQuery}`;
  const previewUrl = `${downloadUrl}&preview=1`;

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex flex-wrap items-end gap-4">
          <div>
            <label
              htmlFor="report-type"
              className="block text-xs font-semibold uppercase text-slate-700 mb-1.5"
            >
              Jenis Laporan
            </label>
            <select
              id="report-type"
              value={reportType}
              onChange={(e) => {
                setReportType(e.target.value as ReportKind);
                setCategoryFilter('all');
              }}
              className="px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
            >
              <option value="services">Produk &amp; Layanan MICE</option>
              <option value="articles">Artikel &amp; Berita</option>
              <option value="hotels">Unit Hotel Parador</option>
              <option value="messages">Pesan Masuk &amp; Penawaran</option>
            </select>
          </div>

          {categoryOptions.length > 1 && (
            <div>
              <label
                htmlFor="report-cat"
                className="block text-xs font-semibold uppercase text-slate-700 mb-1.5"
              >
                Filter Kategori
              </label>
              <select
                id="report-cat"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
              >
                <option value="all">Semua Kategori</option>
                {categoryOptions
                  .filter((c) => c !== 'all')
                  .map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
              </select>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPdfPreviewUrl(previewUrl)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase border border-slate-300 text-slate-800 rounded hover:bg-slate-50"
          >
            <Eye className="w-4 h-4" />
            <span>Pratinjau PDF</span>
          </button>

          <a
            href={downloadUrl}
            download={`laporan-${reportType}-parador.pdf`}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase bg-[#16181c] text-white rounded hover:bg-slate-800"
          >
            <Download className="w-4 h-4" />
            <span>Export PDF</span>
          </a>
        </div>
      </div>

      {/* Data Table Preview */}
      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-slate-600" />
            <h2 className="text-sm font-bold text-slate-900">
              Pratinjau Data Laporan
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-500">
            Format Dokumen: A4 Portrait PDF
          </span>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="p-8 text-center text-xs text-slate-500">
              Menyiapkan data laporan...
            </div>
          ) : reportType === 'services' ? (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase text-slate-600">
                  <th className="py-3 px-4">No</th>
                  <th className="py-3 px-4">Nama Paket / Venue</th>
                  <th className="py-3 px-4">Unit Hotel</th>
                  <th className="py-3 px-4">Kategori</th>
                  <th className="py-3 px-4 text-right">Kapasitas</th>
                  <th className="py-3 px-4 text-right">Harga Mulai</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredServices.map((s, i) => (
                  <tr key={s.id}>
                    <td className="py-2.5 px-4 text-xs font-mono">{i + 1}</td>
                    <td className="py-2.5 px-4 font-medium text-slate-900">
                      {s.title}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">
                      {hotelMap.get(s.hotelId) || '-'}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">
                      {s.category}
                    </td>
                    <td className="py-2.5 px-4 text-xs font-mono tabular-nums text-right">
                      {s.capacityPax} pax
                    </td>
                    <td className="py-2.5 px-4 text-xs font-mono tabular-nums text-right font-medium">
                      {formatRupiah(s.priceStart)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : reportType === 'articles' ? (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase text-slate-600">
                  <th className="py-3 px-4">No</th>
                  <th className="py-3 px-4">Judul Artikel</th>
                  <th className="py-3 px-4">Kategori</th>
                  <th className="py-3 px-4">Penulis</th>
                  <th className="py-3 px-4">Tanggal</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredArticles.map((a, i) => (
                  <tr key={a.id}>
                    <td className="py-2.5 px-4 text-xs font-mono">{i + 1}</td>
                    <td className="py-2.5 px-4 font-medium text-slate-900">
                      {a.title}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">
                      {a.category}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">
                      {a.author}
                    </td>
                    <td className="py-2.5 px-4 text-xs font-mono">
                      {a.publishedAt}
                    </td>
                    <td className="py-2.5 px-4 text-xs">
                      {a.status === 'published' ? 'Terbit' : 'Draft'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : reportType === 'hotels' ? (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase text-slate-600">
                  <th className="py-3 px-4">No</th>
                  <th className="py-3 px-4">Nama Unit Hotel</th>
                  <th className="py-3 px-4">Merek</th>
                  <th className="py-3 px-4">Kota</th>
                  <th className="py-3 px-4">Telepon</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {hotels.map((h, i) => (
                  <tr key={h.id}>
                    <td className="py-2.5 px-4 text-xs font-mono">{i + 1}</td>
                    <td className="py-2.5 px-4 font-medium text-slate-900">
                      {h.name}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">
                      {h.brand}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">
                      {h.city}
                    </td>
                    <td className="py-2.5 px-4 text-xs font-mono">{h.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold uppercase text-slate-600">
                  <th className="py-3 px-4">No</th>
                  <th className="py-3 px-4">Pengirim</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Subjek / Hotel</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {messages.map((m, i) => (
                  <tr key={m.id}>
                    <td className="py-2.5 px-4 text-xs font-mono">{i + 1}</td>
                    <td className="py-2.5 px-4 font-medium text-slate-900">
                      {m.fullName}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">
                      {m.email}
                    </td>
                    <td className="py-2.5 px-4 text-xs text-slate-600">
                      {m.subject}
                    </td>
                    <td className="py-2.5 px-4 text-xs uppercase font-mono">
                      {m.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Inline PDF Preview Modal */}
      {pdfPreviewUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau Dokumen PDF"
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setPdfPreviewUrl(null)}
        >
          <div
            className="bg-white rounded-lg max-w-4xl w-full h-[85vh] flex flex-col overflow-hidden border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3 border-b border-slate-200 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">
                Pratinjau Dokumen PDF
              </h3>
              <div className="flex items-center gap-3">
                <a
                  href={downloadUrl}
                  download={`laporan-${reportType}-parador.pdf`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-slate-900 text-white rounded"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPdfPreviewUrl(null)}
                  aria-label="Tutup pratinjau PDF"
                  className="p-1.5 rounded hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <iframe
              src={pdfPreviewUrl}
              title="Pratinjau Laporan PDF"
              className="flex-1 w-full bg-slate-100"
            />
          </div>
        </div>
      )}
    </div>
  );
}
