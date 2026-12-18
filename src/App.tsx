import React from 'react';
import {AppProvider, useApp} from './context/AppContext';
import {BUSINESS_SECTORS} from './data/kavenridgeData';
import {Header} from './components/Header';
import {Footer} from './components/Footer';
import {HomePage} from './pages/HomePage';
import {AboutPage} from './pages/AboutPage';
import {SectorsPage} from './pages/SectorsPage';
import {SectorDetailPage} from './pages/SectorDetailPage';
import {SolutionsPage} from './pages/SolutionsPage';
import {ApproachPage} from './pages/ApproachPage';
import {LeadershipPage} from './pages/LeadershipPage';
import {InsightsPage} from './pages/InsightsPage';
import {InsightDetailPage} from './pages/InsightDetailPage';
import {ContactPage} from './pages/ContactPage';
import {EditorialPage} from './pages/EditorialPage';
import {LegalPage} from './pages/LegalPage';
import {NotFoundPage} from './pages/NotFoundPage';

const RouteView: React.FC = () => {
  const {path, insights} = useApp();

  if (path === '/') return <HomePage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/sectors') return <SectorsPage />;
  if (path.startsWith('/sectors/')) {
    const slug = path.replace('/sectors/', '');
    const sector = BUSINESS_SECTORS.find((s) => s.slug === slug);
    return sector ? <SectorDetailPage sector={sector} /> : <NotFoundPage />;
  }
  if (path === '/solutions') return <SolutionsPage />;
  if (path === '/approach') return <ApproachPage />;
  if (path === '/leadership') return <LeadershipPage />;
  if (path === '/insights') return <InsightsPage />;
  if (path.startsWith('/insights/')) {
    const slug = path.replace('/insights/', '');
    const article = insights.find((a) => a.slug === slug);
    return article ? <InsightDetailPage article={article} /> : <NotFoundPage />;
  }
  if (path === '/contact') return <ContactPage />;
  if (path === '/editorial') return <EditorialPage />;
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
