import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ClinicStoreProvider, useClinicStore } from './context/ClinicStoreContext';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/layout/Navbar';
import { LightFooter } from './components/layout/LightFooter';
import { FloatingWhatsApp } from './components/layout/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { BookAppointmentPage } from './pages/BookAppointmentPage';
import { MyAppointmentsPage } from './pages/MyAppointmentsPage';
import { DepartmentDetailPage } from './pages/DepartmentDetailPage';
import { SpecialitiesPage } from './pages/SpecialitiesPage';
import { DoctorsPage } from './pages/DoctorsPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { AdminPage } from './pages/AdminPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const { loading } = useClinicStore();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-sky-200 border-t-sky-600" />
          <p className="mt-3 text-sm font-semibold text-slate-700">
            Loading Healton Orthopedics Center...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] pb-12 text-[#0F172A] sm:pb-0">
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* English Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/book-appointment" element={<BookAppointmentPage />} />
          <Route path="/my-appointments" element={<MyAppointmentsPage />} />
          <Route path="/departments/:slug" element={<DepartmentDetailPage />} />
          <Route path="/specialities" element={<SpecialitiesPage />} />
          <Route path="/doctors" element={<DoctorsPage />} />
          <Route path="/facilities" element={<FacilitiesPage />} />

          {/* Hindi Routes (Indexable for Hindi Search Queries) */}
          <Route path="/hi" element={<HomePage />} />
          <Route path="/hi/about" element={<AboutPage />} />
          <Route path="/hi/contact" element={<ContactPage />} />
          <Route path="/hi/book-appointment" element={<BookAppointmentPage />} />
          <Route path="/hi/my-appointments" element={<MyAppointmentsPage />} />
          <Route path="/hi/departments/:slug" element={<DepartmentDetailPage />} />
          <Route path="/hi/specialities" element={<SpecialitiesPage />} />
          <Route path="/hi/doctors" element={<DoctorsPage />} />
          <Route path="/hi/facilities" element={<FacilitiesPage />} />

          {/* Admin Portal */}
          <Route path="/admin" element={<AdminPage />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <LightFooter />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ClinicStoreProvider>
        <LanguageProvider>
          <ScrollToTop />
          <AppShell />
        </LanguageProvider>
      </ClinicStoreProvider>
    </BrowserRouter>
  );
}
