import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, MapPin, Phone, Users, X } from 'lucide-react';
import type { HotelUnit, ServicePackage } from '../types';
import { formatRupiah } from '../lib/validation';
import { SafeImage } from '../components/SafeImage';

interface HotelDetailPageProps {
  hotel: HotelUnit;
  services: ServicePackage[];
  onNavigate: (path: string) => void;
}

export function HotelDetailPage({
  hotel,
  services,
  onNavigate,
}: HotelDetailPageProps) {
  const [selectedService, setSelectedService] = useState<ServicePackage | null>(null);

  return (
    <div>
      {/* Banner */}
      <section className="relative py-16 bg-[#181a1f] text-white overflow-hidden">
        <SafeImage
          src="/images/ballroom-cover.jpg"
          alt={hotel.name}
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/85"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-300 mb-3">
            MICE &amp; Events Venue
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
            {hotel.name}
          </h1>
          <p className="text-sm text-slate-200 max-w-xl mx-auto">
            Pilihan ruang pertemuan dan fasilitas acara terbaik untuk kebutuhan bisnis dan perayaan Anda.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <a
            href="/meeting-events"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/meeting-events');
            }}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-slate-900 mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Daftar Destinasi Hotel</span>
          </a>

          {/* Hotel Info Strip */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 mb-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                {hotel.brand} · {hotel.city}
              </p>
              <p className="text-sm text-slate-700 leading-relaxed mb-3">
                {hotel.description}
              </p>
              <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  {hotel.address}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Phone className="w-3.5 h-3.5 text-slate-500" />
                  {hotel.phone}
                </span>
              </div>
            </div>
            <div className="aspect-[16/10] rounded-md overflow-hidden border border-slate-200">
              <SafeImage
                src={hotel.image}
                alt={hotel.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {services.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-slate-300 rounded-lg">
              <p className="text-sm text-slate-600 mb-4">
                Belum ada paket rapat atau venue yang terdaftar untuk unit hotel ini.
              </p>
              <a
                href={`/contact?subject=${encodeURIComponent(hotel.name)}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/contact?subject=${encodeURIComponent(hotel.name)}`);
                }}
                className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold uppercase bg-slate-900 text-white rounded"
              >
                Hubungi Tim MICE
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((pkg) => (
                <article
                  key={pkg.id}
                  className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col shadow-xs"
                >
                  <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                    <SafeImage
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
                      <span>{pkg.category}</span>
                      <span className="font-mono tabular-nums inline-flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        Maks {pkg.capacityPax} pax
                      </span>
                    </div>
                    <h2 className="text-base font-bold uppercase text-slate-900 mb-2">
                      {pkg.title}
                    </h2>
                    <p className="text-xs text-slate-600 leading-relaxed flex-1 mb-4">
                      {pkg.summary}
                    </p>
                    <p className="text-xs font-semibold text-slate-900 font-mono tabular-nums mb-4">
                      Mulai {formatRupiah(pkg.priceStart)}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedService(pkg)}
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 text-xs font-semibold uppercase tracking-wide border border-slate-900 text-slate-900 rounded hover:bg-slate-900 hover:text-white transition-colors"
                    >
                      <span>Lihat Detail</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Package Detail Modal */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pkg-modal-title"
          className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60 bg-slate-100">
              <SafeImage
                src={selectedService.image}
                alt={selectedService.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Tutup detail paket"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 text-white inline-flex items-center justify-center hover:bg-black"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-2">
                <span>{hotel.name}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedService.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  Kapasitas hingga {selectedService.capacityPax} pax
                </span>
              </div>
              <h3
                id="pkg-modal-title"
                className="font-display text-2xl font-bold text-slate-900 mb-3"
              >
                {selectedService.title}
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-5">
                {selectedService.description}
              </p>

              {selectedService.facilities.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-3">
                    Fasilitas Termasuk
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {selectedService.facilities.map((fac, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-slate-700"
                      >
                        <Check className="w-4 h-4 text-slate-900 shrink-0 mt-0.5" />
                        <span>{fac}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200">
                <div>
                  <p className="text-xs text-slate-500">Harga Mulai</p>
                  <p className="text-lg font-bold text-slate-900 font-mono tabular-nums">
                    {formatRupiah(selectedService.priceStart)}
                  </p>
                </div>
                <a
                  href={`/contact?subject=${encodeURIComponent(
                    `${hotel.name} - ${selectedService.title}`
                  )}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setSelectedService(null);
                    onNavigate(
                      `/contact?subject=${encodeURIComponent(hotel.name)}`
                    );
                  }}
                  className="inline-flex items-center justify-center px-5 py-3 text-xs font-semibold uppercase tracking-wide bg-[#16181c] text-white rounded hover:bg-slate-800 transition-colors"
                >
                  Ajukan Penawaran Paket Ini
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
