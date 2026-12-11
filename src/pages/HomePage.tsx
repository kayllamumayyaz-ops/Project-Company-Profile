import { ArrowRight } from 'lucide-react';
import type { Article, CompanyProfile, GalleryItem, HotelUnit } from '../types';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  profile: CompanyProfile;
  hotels: HotelUnit[];
  articles: Article[];
  gallery: GalleryItem[];
  onNavigate: (path: string) => void;
}

export function HomePage({
  profile,
  hotels,
  articles,
  gallery,
  onNavigate,
}: HomePageProps) {
  const pillars = [
    {
      title: 'Lokasi Strategis',
      desc: 'Terletak di pusat bisnis, area komersial, dan destinasi wisata populer di Serpong, BSD, Magelang, Malang, hingga Bali.',
    },
    {
      title: 'MICE & Acara Profesional',
      desc: 'Ballroom luas berkapasitas ratusan tamu, didukung peralatan audio-visual kelas atas serta tim perencana acara berpengalaman.',
    },
    {
      title: 'Cita Rasa Kuliner',
      desc: 'Sajian hidangan internasional dan lokal pilihan dari chef ternama untuk melengkapi momen spesial dan jamuan bisnis Anda.',
    },
  ];

  const stats = [
    { value: profile.statHotels, label: 'Properti Hotel' },
    { value: profile.statMeetingRooms, label: 'Ruang Rapat & Venue' },
    { value: profile.statMaxPax, label: 'Kapasitas Pax Maksimal' },
    { value: profile.statGuests, label: 'Tamu Puas' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[460px] flex items-center justify-center overflow-hidden bg-[#181a1f]">
        <SafeImage
          src={profile.heroImage || '/images/parador-hero.jpg'}
          alt={profile.companyName}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/85"
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center text-white">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-200 mb-4">
            {profile.heroTagline}
          </p>
          <h1
            className="font-display font-bold tracking-tight text-white mb-4"
            style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.75rem)', lineHeight: 1.12 }}
          >
            {profile.heroTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto leading-relaxed mb-8">
            {profile.heroDescription}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="/meeting-events"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/meeting-events');
              }}
              className="inline-flex items-center justify-center px-6 py-3 text-xs sm:text-sm font-semibold tracking-wide uppercase bg-white text-[#16181c] rounded hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              Jelajahi Rapat &amp; Acara
            </a>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about');
              }}
              className="inline-flex items-center justify-center px-6 py-3 text-xs sm:text-sm font-semibold tracking-wide uppercase border border-white/70 text-white rounded hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              Tentang Kami
            </a>
          </div>
        </div>
      </section>

      {/* Standar Pelayanan Terbaik */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-500 mb-2">
              Mengapa Memilih Kami
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Standar Pelayanan Terbaik
            </h2>
            <div className="w-12 h-0.5 bg-slate-900 mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {pillars.map((item) => (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-lg p-6 text-center shadow-xs"
              >
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-2.5">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-6 border-t border-slate-100 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destinasi Unit Hotel */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-500 mb-2">
                Portofolio Properti
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Unit Hotel &amp; Venue Unggulan
              </h2>
            </div>
            <a
              href="/meeting-events"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/meeting-events');
              }}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-slate-600 transition-colors whitespace-nowrap"
            >
              <span>Lihat Semua {hotels.length} Unit</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {hotels.slice(0, 3).map((hotel) => (
              <article
                key={hotel.id}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
                  <SafeImage
                    src={hotel.image}
                    alt={hotel.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs text-slate-500 mb-1">
                    {hotel.brand} <span aria-hidden="true">·</span> {hotel.city}
                  </p>
                  <h3 className="text-base font-bold text-slate-900 uppercase mb-2">
                    {hotel.name}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-4">
                    {hotel.shortDescription}
                  </p>
                  <a
                    href={`/meeting-events/${hotel.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/meeting-events/${hotel.slug}`);
                    }}
                    className="inline-flex items-center justify-center w-full py-2.5 px-4 text-xs font-semibold uppercase tracking-wide border border-slate-900 text-slate-900 rounded hover:bg-slate-900 hover:text-white transition-colors"
                  >
                    Lebih Lengkap
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Berita & Galeri */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-500 mb-2">
                Kabar &amp; Dokumentasi
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                Artikel Terbaru &amp; Galeri Acara
              </h2>
            </div>
            <div className="flex items-center gap-5">
              <a
                href="/articles"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/articles');
                }}
                className="text-sm font-semibold text-slate-900 hover:text-slate-600 whitespace-nowrap"
              >
                Semua Artikel
              </a>
              <a
                href="/gallery"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/gallery');
                }}
                className="text-sm font-semibold text-slate-900 hover:text-slate-600 whitespace-nowrap"
              >
                Lihat Galeri ({gallery.length})
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.slice(0, 3).map((article) => (
              <article
                key={article.id}
                className="border border-slate-200 rounded-lg overflow-hidden flex flex-col bg-white"
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                  <SafeImage
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <p className="text-xs text-slate-500 mb-2">
                    {article.category} <span aria-hidden="true">·</span> {article.publishedAt}
                  </p>
                  <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-4 line-clamp-3">
                    {article.summary}
                  </p>
                  <a
                    href={`/articles/${article.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/articles/${article.slug}`);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-900 hover:underline"
                  >
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dark CTA Section */}
      <section className="bg-[#1b1e23] text-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-300 mb-3">
            Dapatkan Penawaran Terbaik
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
            Merencanakan Acara Spesial atau Rapat Bisnis?
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed mb-8">
            Temukan berbagai pilihan paket rapat, reuni, gathering, hingga pernikahan di unit hotel kami (Atria Hotel Magelang, Atria Gading Serpong, Atria Malang, hingga Fame Hotel).
          </p>
          <a
            href="/meeting-events"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/meeting-events');
            }}
            className="inline-flex items-center justify-center px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wide bg-white text-[#16181c] rounded hover:bg-slate-200 transition-colors"
          >
            Lihat Semua Paket Rapat &amp; Acara
          </a>
        </div>
      </section>
    </div>
  );
}
