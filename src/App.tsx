import { Suspense, lazy, useEffect, useState } from 'react';
import EditorialCarousel from './components/EditorialCarousel';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import LocationSection from './components/LocationSection';
import MenuSection from './components/MenuSection';
import ReviewsSection from './components/ReviewsSection';

const AdminApp = lazy(() => import('./admin/AdminApp'));

function isAdminRoute(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.location.pathname.endsWith('/admin') ||
    window.location.pathname.endsWith('/admin/') ||
    window.location.hash.startsWith('#/admin')
  );
}

export default function App() {
  const [isAdmin, setIsAdmin] = useState(isAdminRoute);

  useEffect(() => {
    const sync = () => setIsAdmin(isAdminRoute());
    window.addEventListener('popstate', sync);
    window.addEventListener('hashchange', sync);
    return () => {
      window.removeEventListener('popstate', sync);
      window.removeEventListener('hashchange', sync);
    };
  }, []);

  if (isAdmin) {
    return (
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-[var(--bg-void)] font-[family-name:var(--font-mono)] text-xs tracking-[0.2em] text-[var(--led-cyan)] uppercase">
            Cargando panel admin…
          </div>
        }
      >
        <AdminApp />
      </Suspense>
    );
  }

  return (
    <div className="relative min-h-screen bg-[var(--bg-void)] text-[var(--text-primary)]">
      <div className="film-grain fixed inset-0 z-40" aria-hidden="true" />
      <Header />
      <main>
        <HeroSection />
        <EditorialCarousel />
        <MenuSection />
        <ReviewsSection />
        <LocationSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
