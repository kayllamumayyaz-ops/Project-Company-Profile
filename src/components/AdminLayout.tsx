import { useState, type ReactNode } from 'react';
import {
  Briefcase,
  Building2,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Images,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import type { AdminUser } from '../types';

interface AdminLayoutProps {
  currentPath: string;
  adminUser: AdminUser;
  onNavigate: (path: string) => void;
  onLogout: () => void;
  pageTitle: string;
  children: ReactNode;
}

export function AdminLayout({
  currentPath,
  adminUser,
  onNavigate,
  onLogout,
  pageTitle,
  children,
}: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { label: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { label: 'Profil Perusahaan', path: '/admin/profile', icon: SlidersHorizontal },
    { label: 'Unit Hotel', path: '/admin/hotels', icon: Building2 },
    { label: 'Produk & Layanan', path: '/admin/services', icon: Briefcase },
    { label: 'Artikel & Berita', path: '/admin/articles', icon: FileText },
    { label: 'Galeri Foto', path: '/admin/gallery', icon: Images },
    { label: 'Pesan Masuk', path: '/admin/messages', icon: Mail },
    { label: 'Laporan PDF', path: '/admin/reports', icon: FileSpreadsheet },
  ];

  const isActive = (path: string) => {
    if (path === '/admin') return currentPath === '/admin';
    return currentPath.startsWith(path);
  };

  const handleNav = (path: string) => {
    setSidebarOpen(false);
    onNavigate(path);
  };

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-[#16181c] text-slate-200 flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 px-5 border-b border-white/10 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold tracking-wider uppercase text-white">
              PARADOR ADMIN
            </p>
            <p className="text-[11px] text-slate-400">Backend Management</p>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Tutup menu admin"
            className="lg:hidden p-1.5 rounded hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav aria-label="Menu Admin" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.path);
                }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  active
                    ? 'bg-white text-[#16181c]'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-1">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('/');
            }}
            className="flex items-center gap-3 px-3 py-2 rounded-md text-xs font-medium text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <ExternalLink className="w-4 h-4 shrink-0" />
            <span>Lihat Website Publik</span>
          </a>
          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-xs font-medium text-red-300 hover:bg-red-500/15 hover:text-red-200"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka menu admin"
              className="lg:hidden p-2 rounded border border-slate-200 hover:bg-slate-50"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <p className="text-xs text-slate-500 truncate">
                Administrator / {pageTitle}
              </p>
              <h1 className="text-base sm:text-lg font-bold text-slate-900 truncate">
                {pageTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden sm:block text-right">
              <p className="text-xs font-semibold text-slate-900">
                {adminUser.name}
              </p>
              <p className="text-[11px] text-slate-500">{adminUser.email}</p>
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-slate-300 text-slate-700 rounded hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
