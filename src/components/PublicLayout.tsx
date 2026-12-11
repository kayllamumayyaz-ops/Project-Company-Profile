import { useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import type { AdminUser, CompanyProfile } from '../types';

interface PublicLayoutProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  profile: CompanyProfile | null;
  adminUser: AdminUser | null;
  children: ReactNode;
}

export function PublicLayout({
  currentPath,
  onNavigate,
  profile,
  adminUser,
  children,
}: PublicLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Rapat & Acara', path: '/meeting-events' },
    { label: 'Artikel', path: '/articles' },
    { label: 'Contact Us', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath.startsWith(path);
  };

  const handleLink = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-[#16181c]/95 backdrop-blur border-b border-white/10 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLink('/');
            }}
            className="text-sm sm:text-base font-bold tracking-[0.08em] uppercase text-white whitespace-nowrap shrink-0"
          >
            {profile?.brandMark || 'PARADOR HOTELS'}
          </a>

          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300"
          >
            {navLinks.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.path);
                }}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-white ${
                  isActive(item.path)
                    ? 'text-white border-b border-white'
                    : 'text-slate-300'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={adminUser ? '/admin' : '/login'}
              onClick={(e) => {
                e.preventDefault();
                handleLink(adminUser ? '/admin' : '/login');
              }}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide bg-white text-[#16181c] rounded hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0"
            >
              {adminUser ? 'Dashboard Admin' : 'Login Admin'}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded text-white hover:bg-white/10 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Menu Seluler"
            className="md:hidden border-t border-white/10 bg-[#16181c] px-4 py-4 space-y-2"
          >
            {navLinks.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.path);
                }}
                className={`block px-3 py-2.5 rounded text-sm font-medium ${
                  isActive(item.path)
                    ? 'bg-white/10 text-white'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/gallery"
              onClick={(e) => {
                e.preventDefault();
                handleLink('/gallery');
              }}
              className={`block px-3 py-2.5 rounded text-sm font-medium ${
                isActive('/gallery')
                  ? 'bg-white/10 text-white'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              Galeri
            </a>
            <div className="pt-2 border-t border-white/10">
              <a
                href={adminUser ? '/admin' : '/login'}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(adminUser ? '/admin' : '/login');
                }}
                className="block w-full text-center px-4 py-2.5 text-sm font-semibold bg-white text-[#16181c] rounded"
              >
                {adminUser ? 'Dashboard Admin' : 'Login Admin'}
              </a>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-[#16181c] text-slate-300 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-white/10">
            <div>
              <p className="text-sm font-bold tracking-wider uppercase text-white mb-2">
                {profile?.companyName || 'Parador Hotels & Resorts Management'}
              </p>
              <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                Manajemen perhotelan terkemuka di Indonesia yang menghadirkan layanan akomodasi dan MICE berstandar internasional.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Tautan Halaman
              </p>
              <ul className="grid grid-cols-2 gap-2 text-xs">
                <li>
                  <a
                    href="/"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLink('/');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="/about"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLink('/about');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/meeting-events"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLink('/meeting-events');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Rapat &amp; Acara
                  </a>
                </li>
                <li>
                  <a
                    href="/articles"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLink('/articles');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Artikel &amp; Berita
                  </a>
                </li>
                <li>
                  <a
                    href="/gallery"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLink('/gallery');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Galeri Foto
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLink('/contact');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Kantor Pusat &amp; Portal
              </p>
              <p className="text-xs text-slate-400 leading-relaxed mb-2">
                {profile?.address}
              </p>
              <p className="text-xs text-slate-400 mb-3">{profile?.email}</p>
              <a
                href={adminUser ? '/admin' : '/login'}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(adminUser ? '/admin' : '/login');
                }}
                className="inline-block text-xs font-medium text-white underline underline-offset-4 hover:text-slate-200"
              >
                {adminUser ? 'Masuk ke Dashboard Admin' : 'Portal Administrator'}
              </a>
            </div>
          </div>
          <div className="pt-6 text-center text-xs text-slate-400">
            &copy; 2026 {profile?.companyName || 'Parador Hotels & Resorts Management'}. Tugas Praktikum Rekayasa Web.
          </div>
        </div>
      </footer>
    </div>
  );
}
