import { useCallback, useEffect, useState } from 'react';
import type {
  AdminUser,
  Article,
  CompanyProfile,
  GalleryItem,
  HotelUnit,
  ServicePackage,
} from './types';
import { PublicLayout } from './components/PublicLayout';
import { AdminLayout } from './components/AdminLayout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { MeetingEventsPage } from './pages/MeetingEventsPage';
import { HotelDetailPage } from './pages/HotelDetailPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { LoginPage } from './pages/LoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminProfilePage } from './pages/admin/AdminProfilePage';
import { AdminHotelsPage } from './pages/admin/AdminHotelsPage';
import { AdminServicesPage } from './pages/admin/AdminServicesPage';
import { AdminArticlesPage } from './pages/admin/AdminArticlesPage';
import { AdminGalleryPage } from './pages/admin/AdminGalleryPage';
import { AdminMessagesPage } from './pages/admin/AdminMessagesPage';
import { AdminReportsPage } from './pages/admin/AdminReportsPage';
import {
  adminFetch,
  clearAdminToken,
  registerUnauthorizedHandler,
} from './lib/authClient';

interface PublicBundle {
  profile: CompanyProfile;
  hotels: HotelUnit[];
  services: ServicePackage[];
  articles: Article[];
  gallery: GalleryItem[];
}

export default function App() {
  const [locationPath, setLocationPath] = useState(
    () => window.location.pathname + window.location.search
  );
  const [publicData, setPublicData] = useState<PublicBundle | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  const navigate = useCallback((to: string) => {
    if (to !== window.location.pathname + window.location.search) {
      window.history.pushState({}, '', to);
      setLocationPath(to);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const refreshPublic = useCallback(async () => {
    const res = await fetch('/api/public/home');
    if (res.ok) {
      const data = (await res.json()) as PublicBundle;
      setPublicData(data);
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setLocationPath(window.location.pathname + window.location.search);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    registerUnauthorizedHandler(() => {
      setAdminUser(null);
      navigate('/login');
    });
  }, [navigate]);

  useEffect(() => {
    refreshPublic();
    adminFetch('/api/auth/me')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        setAdminUser(data?.user ?? null);
      })
      .finally(() => setAuthChecked(true));
  }, [refreshPublic]);

  const pathname = locationPath.split('?')[0] || '/';
  const searchParams = new URLSearchParams(locationPath.split('?')[1] || '');

  // Middleware guard for /admin/* routes
  useEffect(() => {
    if (!authChecked) return;
    if (pathname.startsWith('/admin') && !adminUser) {
      navigate('/login');
    } else if (pathname === '/login' && adminUser) {
      navigate('/admin');
    }
  }, [authChecked, pathname, adminUser, navigate]);

  async function handleLogout() {
    await adminFetch('/api/auth/logout', { method: 'POST' });
    clearAdminToken();
    setAdminUser(null);
    navigate('/login');
  }

  if (!publicData || !authChecked) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-slate-600 text-sm">
        Memuat Parador Hotels &amp; Resorts...
      </div>
    );
  }

  // Login route
  if (pathname === '/login') {
    return (
      <LoginPage
        onSuccess={(user) => {
          setAdminUser(user);
          navigate('/admin');
        }}
        onNavigate={navigate}
      />
    );
  }

  // Protected Admin Routes
  if (pathname.startsWith('/admin')) {
    if (!adminUser) {
      return null;
    }

    let pageTitle = 'Dashboard Admin';
    let content = <AdminDashboardPage onNavigate={navigate} />;

    if (pathname === '/admin/profile') {
      pageTitle = 'Profil Perusahaan';
      content = (
        <AdminProfilePage
          onUpdated={(updatedProfile) =>
            setPublicData((prev) =>
              prev ? { ...prev, profile: updatedProfile } : prev
            )
          }
        />
      );
    } else if (pathname === '/admin/hotels') {
      pageTitle = 'Unit Hotel';
      content = <AdminHotelsPage onDataChanged={refreshPublic} />;
    } else if (pathname === '/admin/services') {
      pageTitle = 'Produk & Layanan';
      content = <AdminServicesPage onDataChanged={refreshPublic} />;
    } else if (pathname === '/admin/articles') {
      pageTitle = 'Artikel & Berita';
      content = <AdminArticlesPage onDataChanged={refreshPublic} />;
    } else if (pathname === '/admin/gallery') {
      pageTitle = 'Galeri Foto';
      content = <AdminGalleryPage onDataChanged={refreshPublic} />;
    } else if (pathname === '/admin/messages') {
      pageTitle = 'Pesan Masuk';
      content = <AdminMessagesPage onDataChanged={refreshPublic} />;
    } else if (pathname === '/admin/reports') {
      pageTitle = 'Laporan PDF';
      content = <AdminReportsPage />;
    }

    return (
      <AdminLayout
        currentPath={pathname}
        adminUser={adminUser}
        onNavigate={navigate}
        onLogout={handleLogout}
        pageTitle={pageTitle}
      >
        {content}
      </AdminLayout>
    );
  }

  // Public Routes
  let publicContent = (
    <HomePage
      profile={publicData.profile}
      hotels={publicData.hotels}
      articles={publicData.articles}
      gallery={publicData.gallery}
      onNavigate={navigate}
    />
  );

  if (pathname === '/about') {
    publicContent = (
      <AboutPage profile={publicData.profile} onNavigate={navigate} />
    );
  } else if (pathname === '/meeting-events') {
    publicContent = (
      <MeetingEventsPage
        hotels={publicData.hotels}
        services={publicData.services}
        onNavigate={navigate}
      />
    );
  } else if (pathname.startsWith('/meeting-events/')) {
    const slugOrName = decodeURIComponent(
      pathname.replace('/meeting-events/', '')
    );
    const hotel = publicData.hotels.find(
      (h) =>
        h.slug === slugOrName ||
        h.name.toLowerCase() === slugOrName.toLowerCase()
    );
    if (hotel) {
      const hotelServices = publicData.services.filter(
        (s) => s.hotelId === hotel.id
      );
      publicContent = (
        <HotelDetailPage
          hotel={hotel}
          services={hotelServices}
          onNavigate={navigate}
        />
      );
    } else {
      publicContent = (
        <MeetingEventsPage
          hotels={publicData.hotels}
          services={publicData.services}
          onNavigate={navigate}
        />
      );
    }
  } else if (pathname === '/articles') {
    publicContent = (
      <ArticlesPage articles={publicData.articles} onNavigate={navigate} />
    );
  } else if (pathname.startsWith('/articles/')) {
    const slug = decodeURIComponent(pathname.replace('/articles/', ''));
    publicContent = (
      <ArticlesPage
        articles={publicData.articles}
        activeSlug={slug}
        onNavigate={navigate}
      />
    );
  } else if (pathname === '/gallery') {
    publicContent = (
      <GalleryPage
        gallery={publicData.gallery}
        hotels={publicData.hotels}
      />
    );
  } else if (pathname === '/contact') {
    publicContent = (
      <ContactPage
        profile={publicData.profile}
        hotels={publicData.hotels}
        initialSubject={searchParams.get('subject') || ''}
      />
    );
  }

  return (
    <PublicLayout
      currentPath={pathname}
      onNavigate={navigate}
      profile={publicData.profile}
      adminUser={adminUser}
    >
      {publicContent}
    </PublicLayout>
  );
}
