import { useMemo, useState } from 'react';
import { X } from 'lucide-react';
import type { GalleryItem, HotelUnit } from '../types';
import { SafeImage } from '../components/SafeImage';

interface GalleryPageProps {
  gallery: GalleryItem[];
  hotels: HotelUnit[];
}

export function GalleryPage({ gallery, hotels }: GalleryPageProps) {
  const [category, setCategory] = useState('Semua');
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const hotelMap = useMemo(
    () => new Map(hotels.map((h) => [h.id, h.name])),
    [hotels]
  );

  const categories = useMemo(() => {
    return ['Semua', ...Array.from(new Set(gallery.map((g) => g.category)))];
  }, [gallery]);

  const filtered = useMemo(() => {
    if (category === 'Semua') return gallery;
    return gallery.filter((g) => g.category === category);
  }, [gallery, category]);

  return (
    <div>
      <section className="relative py-16 bg-[#181a1f] text-white overflow-hidden">
        <SafeImage
          src="/images/pkg-grand-ballroom.jpg"
          alt="Galeri Parador Hotels"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/85"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-300 mb-3">
            Dokumentasi Visual
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
            Galeri Properti &amp; Acara
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto">
            Koleksi dokumentasi ruang pertemuan, grand ballroom, dan momen berkesan di jaringan Parador Hotels &amp; Resorts.
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    category === cat
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="text-xs font-mono text-slate-500 tabular-nums">
              Menampilkan {filtered.length} foto
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightbox(item)}
                className="group text-left bg-white border border-slate-200 rounded-lg overflow-hidden hover:border-slate-400 transition-colors flex flex-col"
              >
                <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 flex-1">
                  <p className="text-xs text-slate-500 mb-1">{item.category}</p>
                  <h2 className="text-sm font-bold text-slate-900 mb-1">
                    {item.title}
                  </h2>
                  <p className="text-xs text-slate-600 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <div
            className="bg-white rounded-lg max-w-3xl w-full overflow-hidden border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-black max-h-[65vh] flex items-center justify-center">
              <SafeImage
                src={lightbox.image}
                alt={lightbox.title}
                className="w-full max-h-[65vh] object-contain"
              />
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Tutup pratinjau foto"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/70 text-white inline-flex items-center justify-center hover:bg-black"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-500 mb-1">
                {lightbox.category}
                {lightbox.hotelId && hotelMap.get(lightbox.hotelId)
                  ? ` · ${hotelMap.get(lightbox.hotelId)}`
                  : ''}
              </p>
              <h3 id="lightbox-title" className="text-base font-bold text-slate-900 mb-1">
                {lightbox.title}
              </h3>
              <p className="text-sm text-slate-600">{lightbox.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
