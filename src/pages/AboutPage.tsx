import { Award, Building2, Compass, Target } from 'lucide-react';
import type { CompanyProfile } from '../types';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  profile: CompanyProfile;
  onNavigate: (path: string) => void;
}

export function AboutPage({ profile, onNavigate }: AboutPageProps) {
  const missionLines = profile.mission
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const pillars = [
    {
      title: 'Excellence',
      desc: 'Selalu memberikan hasil terbaik dalam setiap aspek pelayanan.',
    },
    {
      title: 'Hospitality',
      desc: 'Keramahan tulus yang membuat setiap tamu merasa dihargai.',
    },
    {
      title: 'Innovation',
      desc: 'Beradaptasi cepat dengan tren dan kebutuhan bisnis modern.',
    },
    {
      title: 'Integrity',
      desc: 'Menjaga kepercayaan mitra, tamu, dan seluruh pemangku kepentingan.',
    },
  ];

  return (
    <div>
      {/* Page Banner */}
      <section className="relative py-20 bg-[#181a1f] text-white overflow-hidden">
        <SafeImage
          src={profile.heroImage || '/images/parador-hero.jpg'}
          alt="Tentang Parador Hotels"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/80"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-300 mb-3">
            Corporate Profile
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
            Tentang {profile.companyName}
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto">
            Menghubungkan keramahan khas Indonesia dengan standar pelayanan manajemen perhotelan berkelas dunia.
          </p>
        </div>
      </section>

      {/* Sejarah & Komitmen */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="relative rounded-lg overflow-hidden border border-slate-200 shadow-sm">
            <SafeImage
              src={profile.aboutImage || '/images/about-parador.jpg'}
              alt={profile.aboutTitle}
              className="w-full h-[320px] object-cover"
            />
            <div className="absolute bottom-4 left-4 bg-[#16181c]/95 text-white px-4 py-3 rounded shadow">
              <p className="text-lg font-bold tabular-nums">
                {profile.aboutExperienceYears}
              </p>
              <p className="text-xs text-slate-300">
                Pengalaman Mengelola Portofolio Hospitality di Indonesia
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-500 mb-2">
              Sejarah &amp; Komitmen
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
              {profile.aboutTitle}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line mb-6">
              {profile.aboutDescription}
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-slate-200">
              <div className="flex items-start gap-3">
                <Award className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-slate-900">Standar Bintang 4</p>
                  <p className="text-xs text-slate-500">Fasilitas &amp; Layanan</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Building2 className="w-5 h-5 text-slate-900 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-slate-900">MICE Specialist</p>
                  <p className="text-xs text-slate-500">Ballroom &amp; Meeting Venue</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-500 mb-2">
              Arah &amp; Tujuan
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Visi &amp; Misi Kami
            </h2>
            <div className="w-12 h-0.5 bg-slate-900 mx-auto mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-lg p-7">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-9 h-9 rounded-full bg-slate-900 text-white inline-flex items-center justify-center">
                  <Compass className="w-4 h-4" />
                </span>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  Visi Perusahaan
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{profile.vision}</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-7">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-9 h-9 rounded-full bg-slate-900 text-white inline-flex items-center justify-center">
                  <Target className="w-4 h-4" />
                </span>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  Misi Perusahaan
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                {missionLines.map((line, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-semibold text-slate-400 mt-1">
                      0{i + 1}.
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pilar Pelayanan */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-slate-500 mb-2">
            Nilai Utama
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 mb-10">
            Pilar Pelayanan Kami
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {pillars.map((p) => (
              <div key={p.title}>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 mb-2">
                  {p.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dark CTA */}
      <section className="bg-[#1b1e23] text-white py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl font-bold mb-3">
            Ingin Mengadakan Acara Bersama Parador Hotels?
          </h2>
          <p className="text-sm text-slate-300 mb-6">
            Jelajahi berbagai pilihan paket venue rapat, konferensi, dan acara sosial di jaringan hotel kami.
          </p>
          <a
            href="/meeting-events"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/meeting-events');
            }}
            className="inline-flex items-center justify-center px-6 py-3 text-xs font-semibold uppercase tracking-wide bg-white text-[#16181c] rounded hover:bg-slate-200 transition-colors"
          >
            Lihat Rapat &amp; Acara
          </a>
        </div>
      </section>
    </div>
  );
}
