import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import type { HotelUnit, ServicePackage } from '../types';
import { SafeImage } from '../components/SafeImage';

interface MeetingEventsPageProps {
  hotels: HotelUnit[];
  services: ServicePackage[];
  onNavigate: (path: string) => void;
}

export function MeetingEventsPage({
  hotels,
  services,
  onNavigate,
}: MeetingEventsPageProps) {
  const [brandFilter, setBrandFilter] = useState('Semua');
  const [search, setSearch] = useState('');

  const brands = useMemo(() => {
    const unique = Array.from(new Set(hotels.map((h) => h.brand)));
    return ['Semua', ...unique];
  }, [hotels]);

  const filteredHotels = useMemo(() => {
    return hotels.filter((h) => {
      const matchesBrand = brandFilter === 'Semua' || h.brand === brandFilter;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        h.name.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q);
      return matchesBrand && matchesQuery;
    });
  }, [hotels, brandFilter, search]);

  const countPackages = (hotelId: number) =>
    services.filter((s) => s.hotelId === hotelId).length;

  return (
    <div>
      {/* Banner */}
      <section className="relative py-16 bg-[#181a1f] text-white overflow-hidden">
        <SafeImage
          src="/images/ballroom-cover.jpg"
          alt="Rapat dan Acara Parador Hotels"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/80"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-300 mb-3">
            MICE &amp; Events Venue
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
            Rapat &amp; Acara
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto">
            Temukan ruang pertemuan profesional, grand ballroom, dan tempat acara sosial terbaik di seluruh jaringan hotel kami.
          </p>
        </div>
      </section>

      {/* Daftar Unit Hotel */}
      <section className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-bold uppercase tracking-wide text-slate-900">
                Daftar Unit Hotel
              </h2>
              <p className="text-sm text-slate-500">
                Pilih hotel untuk melihat detail fasilitas, rapat, dan acara yang tersedia.
              </p>
            </div>
            <div className="text-xs font-semibold uppercase tracking-wide bg-[#16181c] text-white px-4 py-2 rounded self-start md:self-auto tabular-nums">
              {filteredHotels.length} Unit Tersedia
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {brands.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setBrandFilter(brand)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    brandFilter === brand
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari hotel atau kota..."
                aria-label="Cari hotel atau kota"
                className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>
          </div>

          {filteredHotels.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-slate-300 rounded-lg">
              <p className="text-sm text-slate-600 mb-3">
                Tidak ada unit hotel yang sesuai dengan pencarian Anda.
              </p>
              <button
                type="button"
                onClick={() => {
                  setBrandFilter('Semua');
                  setSearch('');
                }}
                className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredHotels.map((hotel) => {
                const pkgCount = countPackages(hotel.id);
                return (
                  <article
                    key={hotel.id}
                    className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col shadow-xs hover:border-slate-400 transition-colors"
                  >
                    <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                      <SafeImage
                        src={hotel.image}
                        alt={hotel.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <div className="text-xs text-slate-500 mb-1.5 flex items-center justify-between gap-2">
                        <span>{hotel.city}</span>
                        <span className="font-mono tabular-nums">
                          {pkgCount} Paket/Venue
                        </span>
                      </div>
                      <h3 className="text-sm font-bold uppercase text-slate-900 mb-2">
                        {hotel.name}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed flex-1 mb-5">
                        {hotel.shortDescription}
                      </p>
                      <a
                        href={`/meeting-events/${hotel.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/meeting-events/${hotel.slug}`);
                        }}
                        className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 text-xs font-semibold uppercase tracking-wide border border-slate-900 text-slate-900 rounded hover:bg-slate-900 hover:text-white transition-colors"
                      >
                        <span>Lebih Lengkap</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 bg-slate-50 border-t border-slate-200 text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <h2 className="text-lg font-bold text-slate-900 mb-2">
            Butuh Penawaran Khusus / Custom Event?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mb-6">
            Tim MICE Specialist kami siap membantu merencanakan tata letak ruangan, menu katering, hingga peralatan audio-visual sesuai anggaran acara Anda.
          </p>
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="inline-flex items-center justify-center px-6 py-3 text-xs font-semibold uppercase tracking-wide bg-[#16181c] text-white rounded hover:bg-slate-800 transition-colors"
          >
            Hubungi Tim MICE Kami
          </a>
        </div>
      </section>
    </div>
  );
}
