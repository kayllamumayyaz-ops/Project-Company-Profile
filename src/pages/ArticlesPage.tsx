import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import type { Article } from '../types';
import { SafeImage } from '../components/SafeImage';

interface ArticlesPageProps {
  articles: Article[];
  activeSlug?: string;
  onNavigate: (path: string) => void;
}

export function ArticlesPage({
  articles,
  activeSlug,
  onNavigate,
}: ArticlesPageProps) {
  const [category, setCategory] = useState('Semua');
  const [search, setSearch] = useState('');

  const categories = useMemo(() => {
    return ['Semua', ...Array.from(new Set(articles.map((a) => a.category)))];
  }, [articles]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return articles.filter((a) => {
      const catOk = category === 'Semua' || a.category === category;
      const queryOk =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [articles, category, search]);

  if (activeSlug) {
    const article = articles.find((a) => a.slug === activeSlug);
    if (!article) {
      return (
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold text-slate-900 mb-3">
            Artikel Tidak Ditemukan
          </h1>
          <button
            type="button"
            onClick={() => onNavigate('/articles')}
            className="px-5 py-2.5 text-xs font-semibold uppercase bg-slate-900 text-white rounded"
          >
            Kembali ke Daftar Artikel
          </button>
        </div>
      );
    }

    return (
      <article className="py-12 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <a
            href="/articles"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/articles');
            }}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 hover:text-slate-900 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Artikel &amp; Berita</span>
          </a>

          <p className="text-xs text-slate-500 mb-3">
            {article.category} <span aria-hidden="true">·</span>{' '}
            <span className="font-mono">{article.publishedAt}</span>{' '}
            <span aria-hidden="true">·</span> {article.author}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 leading-tight mb-6">
            {article.title}
          </h1>
          <div className="aspect-[16/9] rounded-lg overflow-hidden border border-slate-200 mb-8 bg-slate-100">
            <SafeImage
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-base font-medium text-slate-800 leading-relaxed mb-6 pb-6 border-b border-slate-200">
            {article.summary}
          </p>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
            {article.content}
          </div>
        </div>
      </article>
    );
  }

  return (
    <div>
      <section className="relative py-16 bg-[#181a1f] text-white overflow-hidden">
        <SafeImage
          src="/images/parador-aerial.jpeg"
          alt="Artikel dan Berita Parador Hotels"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/85"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-slate-300 mb-3">
            Berita &amp; Wawasan
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
            Artikel &amp; Berita Perusahaan
          </h1>
          <p className="text-sm sm:text-base text-slate-200 max-w-2xl mx-auto">
            Kabar terbaru seputar pengembangan properti, panduan penyelenggaraan acara MICE, dan tren industri perhotelan.
          </p>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-200">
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
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari artikel..."
                aria-label="Cari artikel"
                className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-slate-900"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-slate-300 rounded-lg">
              <p className="text-sm text-slate-600">
                Belum ada artikel yang sesuai dengan filter Anda.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((article) => (
                <article
                  key={article.id}
                  className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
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
                      {article.category} <span aria-hidden="true">·</span>{' '}
                      <span className="font-mono">{article.publishedAt}</span>
                    </p>
                    <h2 className="text-base font-bold text-slate-900 mb-2 leading-snug">
                      {article.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed flex-1 mb-4">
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
                      <span>Baca Artikel</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
