import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { InitiativesPage } from './pages/InitiativesPage';
import { McciPage } from './pages/McciPage';
import { AcademyPage } from './pages/AcademyPage';
import { DarulQazaPage } from './pages/DarulQazaPage';
import { SpanNikahPage } from './pages/SpanNikahPage';
import { MeezanPage } from './pages/MeezanPage';
import { ScholarshipsPage } from './pages/ScholarshipsPage';
import { CommunityWelfarePage } from './pages/CommunityWelfarePage';
import { ImpactPage } from './pages/ImpactPage';
import { NewsPage } from './pages/NewsPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { ContactPage } from './pages/ContactPage';
import { GetAssistancePage } from './pages/GetAssistancePage';
import { VolunteerPage } from './pages/VolunteerPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
};

export function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/initiatives" element={<InitiativesPage />} />
          <Route path="/initiatives/mcci" element={<McciPage />} />
          <Route path="/initiatives/span-international-academy" element={<AcademyPage />} />
          <Route path="/initiatives/darul-qaza" element={<DarulQazaPage />} />
          <Route path="/initiatives/span-nikah" element={<SpanNikahPage />} />
          <Route path="/initiatives/meezan" element={<MeezanPage />} />
          <Route path="/initiatives/scholarships" element={<ScholarshipsPage />} />
          <Route path="/initiatives/community-welfare" element={<CommunityWelfarePage />} />
          <Route path="/impact" element={<ImpactPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:slug" element={<NewsDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/get-assistance" element={<GetAssistancePage />} />
          <Route path="/volunteer" element={<VolunteerPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
