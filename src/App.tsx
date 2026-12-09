import { useState, useEffect, useCallback } from 'react';
import { Header } from './components/Header';
import { HomeGallery } from './components/HomeGallery';
import { PortfolioGrid } from './components/PortfolioGrid';
import { VideoGrid } from './components/VideoGrid';
import { MerchShowcase } from './components/MerchShowcase';
import { DigitalShowcase } from './components/DigitalShowcase';
import { BlogGrid } from './components/BlogGrid';
import { AboutGear } from './components/AboutGear';
import { ContactDock } from './components/ContactDock';
import { BriefingModal } from './components/BriefingModal';
import { LegalModal } from './components/LegalModal';
import type { LegalTab } from './components/LegalModal';

type AppTab = 'HOME' | 'PORTFOLIO' | 'PROYECTOS' | 'VÍDEOS' | 'MERCH' | 'DIGITAL' | '+INFO';

const TAB_TO_PATH: Record<AppTab, string> = {
  HOME: '/',
  PORTFOLIO: '/portfolio',
  PROYECTOS: '/projects',
  'VÍDEOS': '/videos',
  MERCH: '/merch',
  DIGITAL: '/digital',
  '+INFO': '/about',
};

function resolveInitialRoute(isMainDomain: boolean, isMerchSubdomain: boolean): { tab: AppTab; legalTab?: LegalTab; scrollToContact?: boolean } {
  if (typeof window === 'undefined') return { tab: 'HOME' };
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (path === '/portfolio') return { tab: 'PORTFOLIO' };
  if (path === '/projects' || path === '/proyectos') return { tab: 'PROYECTOS' };
  if (path === '/videos') return { tab: 'VÍDEOS' };
  if (path === '/merch' && !isMainDomain) return { tab: 'MERCH' };
  if (path === '/digital') return { tab: 'DIGITAL' };
  if (path === '/about' || path === '/info') return { tab: '+INFO' };
  if (path === '/contact') return { tab: isMerchSubdomain ? 'MERCH' : 'HOME', scrollToContact: true };
  if (path === '/impressum') return { tab: isMerchSubdomain ? 'MERCH' : 'HOME', legalTab: 'IMPRESSUM' };
  if (path === '/privacy') return { tab: isMerchSubdomain ? 'MERCH' : 'HOME', legalTab: 'PRIVACY' };
  if (path === '/cookies') return { tab: isMerchSubdomain ? 'MERCH' : 'HOME', legalTab: 'COOKIES' };
  return { tab: isMerchSubdomain ? 'MERCH' : 'HOME' };
}

export function App() {
  const hostname = typeof window !== 'undefined' ? window.location.hostname.toLowerCase() : '';
  const isMainDomain = hostname === 'matices.ch' || hostname === 'www.matices.ch';
  const isMerchSubdomain = hostname === 'hallo.matices.ch' || hostname === 'www.hallo.matices.ch';

  const initialRoute = resolveInitialRoute(isMainDomain, isMerchSubdomain);

  const [activeTab, setActiveTab] = useState<AppTab>(initialRoute.tab);
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [bookingInitialType, setBookingInitialType] = useState<string | undefined>(undefined);
  
  // LEGAL MODAL STATE (SWISS nLPD & COMPLIANCE)
  const [legalModalOpen, setLegalModalOpen] = useState<boolean>(Boolean(initialRoute.legalTab));
  const [legalInitialTab, setLegalInitialTab] = useState<LegalTab>(initialRoute.legalTab || 'IMPRESSUM');

  const handleOpenBooking = (type?: string) => {
    setBookingInitialType(type);
    setBookingModalOpen(true);
  };

  const handleOpenLegal = useCallback((tab: LegalTab = 'IMPRESSUM') => {
    setLegalInitialTab(tab);
    setLegalModalOpen(true);
  }, []);

  const handleSelectTab = useCallback((tab: AppTab) => {
    let resolvedTab = tab === 'MERCH' && isMainDomain ? 'HOME' : tab;
    if (isMerchSubdomain && resolvedTab === 'HOME') {
      resolvedTab = 'MERCH';
    }
    setActiveTab(resolvedTab);
    const targetPath = isMerchSubdomain && resolvedTab === 'MERCH' ? '/' : (TAB_TO_PATH[resolvedTab] || '/');
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [isMainDomain, isMerchSubdomain]);

  useEffect(() => {
    if (initialRoute.scrollToContact) {
      setTimeout(() => {
        document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }

    const onPopState = () => {
      const route = resolveInitialRoute(isMainDomain, isMerchSubdomain);
      setActiveTab(route.tab);
      if (route.legalTab) {
        setLegalInitialTab(route.legalTab);
        setLegalModalOpen(true);
      } else {
        setLegalModalOpen(false);
      }
      if (route.scrollToContact) {
        setTimeout(() => {
          document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    };

    const onWebMcpNavigate = (e: Event) => {
      const section = (e as CustomEvent<{ section: string }>).detail?.section;
      const map: Record<string, AppTab> = {
        home: isMerchSubdomain ? 'MERCH' : 'HOME',
        portfolio: 'PORTFOLIO',
        projects: 'PROYECTOS',
        videos: 'VÍDEOS',
        digital: 'DIGITAL',
        about: '+INFO',
      };
      if (section === 'contact') {
        document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
      } else if (section && map[section]) {
        handleSelectTab(map[section]);
      }
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('matices:navigate', onWebMcpNavigate);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('matices:navigate', onWebMcpNavigate);
    };
  }, [handleSelectTab, initialRoute.scrollToContact, isMainDomain, isMerchSubdomain]);

  return (
    <div className="min-h-screen bg-white text-[#0F0F12] font-sans selection:bg-[#0F0F12] selection:text-white relative">
      
      {/* STICKY HEADER */}
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onSelectCategory={setSelectedCategory}
        onOpenBooking={handleOpenBooking}
      />

      {/* MAIN VIEWPORT SWITCHER */}
      <main className="w-full">
        {activeTab === 'HOME' && (
          <HomeGallery
            onOpenBooking={handleOpenBooking}
          />
        )}

        {activeTab === 'PORTFOLIO' && (
          <PortfolioGrid
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onOpenBooking={handleOpenBooking}
          />
        )}

        {activeTab === 'PROYECTOS' && (
          <BlogGrid />
        )}

        {activeTab === 'VÍDEOS' && (
          <VideoGrid
            onOpenBooking={handleOpenBooking}
          />
        )}

        {activeTab === 'MERCH' && !isMainDomain && (
          <MerchShowcase
            onOpenBooking={handleOpenBooking}
            onOpenLegal={handleOpenLegal}
          />
        )}

        {activeTab === 'DIGITAL' && (
          <DigitalShowcase
            onOpenBooking={handleOpenBooking}
          />
        )}

        {activeTab === '+INFO' && (
          <AboutGear />
        )}
      </main>

      {/* FOOTER & FLOATING DOCK (OCULTO EN PESTAÑA MERCH PARA TERMINAR CON EL FORMULARIO DE PERSONALIZACIÓN) */}
      {(activeTab !== 'MERCH' || isMainDomain) && (
        <ContactDock
          onOpenBooking={handleOpenBooking}
          onOpenLegal={handleOpenLegal}
          onSelectTab={handleSelectTab}
        />
      )}

      {/* INTERACTIVE BRIEFING & BOOKING MODAL */}
      <BriefingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialType={bookingInitialType}
      />

      {/* SWISS COMPLIANCE LEGAL MODAL (nLPD / FADP, IMPRESSUM & COOKIES) */}
      <LegalModal
        isOpen={legalModalOpen}
        onClose={() => setLegalModalOpen(false)}
        initialTab={legalInitialTab}
      />

    </div>
  );
}

export default App;
