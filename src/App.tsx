import React from 'react';
import {AppProvider, useApp} from './context/AppContext';
import {BUSINESS_DIVISIONS} from './data/kavenridgeData';
import {Header} from './components/Header';
import {Footer} from './components/Footer';
import {HomePage} from './pages/HomePage';
import {AboutPage} from './pages/AboutPage';
import {BusinessesPage} from './pages/BusinessesPage';
import {BusinessDetailPage} from './pages/BusinessDetailPage';
import {SolutionsPage} from './pages/SolutionsPage';
import {LeadershipPage} from './pages/LeadershipPage';
import {PartnershipsPage} from './pages/PartnershipsPage';
import {ContactPage} from './pages/ContactPage';
import {FaqPage} from './pages/FaqPage';
import {LegalPage} from './pages/LegalPage';
import {CorporateFilmPage} from './pages/CorporateFilmPage';
import {NotFoundPage} from './pages/NotFoundPage';

const RouteView: React.FC = () => {
  const {path} = useApp();

  if (path === '/') return <HomePage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/businesses' || path === '/sectors') return <BusinessesPage />;
  if (path.startsWith('/businesses/')) {
    const slug = path.replace('/businesses/', '');
    const division = BUSINESS_DIVISIONS.find((d) => d.slug === slug);
    return division ? <BusinessDetailPage division={division} /> : <NotFoundPage />;
  }
  if (path.startsWith('/sectors/')) {
    const slug = path.replace('/sectors/', '');
    const division = BUSINESS_DIVISIONS.find((d) => d.slug === slug);
    return division ? <BusinessDetailPage division={division} /> : <NotFoundPage />;
  }
  if (path === '/solutions') return <SolutionsPage />;
  if (path === '/leadership') return <LeadershipPage />;
  if (path === '/partnerships') return <PartnershipsPage />;
  if (path === '/faq') return <FaqPage />;
  if (path === '/contact') return <ContactPage />;
  if (path === '/corporate-film' || path === '/film') return <CorporateFilmPage />;
  if (path === '/privacy-policy') return <LegalPage type="privacy" />;
  if (path === '/terms-of-use') return <LegalPage type="terms" />;
  if (path === '/cookie-policy') return <LegalPage type="cookies" />;

  return <NotFoundPage />;
};

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-white dark:bg-[#071321] text-[#1C2632] dark:text-[#C4CBD3] kr-transition">
        <Header />
        <main id="main-content" className="flex-1">
          <RouteView />
        </main>
        <Footer />
      </div>
    </AppProvider>
  );
}
