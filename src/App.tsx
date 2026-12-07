/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { PujaPage } from './pages/PujaPage.tsx';
import { PujaDetailPage } from './pages/PujaDetailPage.tsx';
import { BookingPage } from './pages/BookingPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { AstrologyAssistant } from './components/AstrologyAssistant.tsx';
import { Language } from './data/translations.ts';
import {
  KASHI_PUJAS,
  KASHI_PUJA_BY_ID,
  KashiPuja,
} from './data/kashiPujas.ts';
import { MessageCircle, Sparkles } from 'lucide-react';

type TabKey = 'home' | 'puja' | 'booking' | 'contact';

function toPujaSlug(puja: KashiPuja): string {
  const base = (puja.nameEn || puja.id || '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return base || puja.id;
}

function getPujaUrlPath(puja: KashiPuja): string {
  return `/puja/${toPujaSlug(puja)}`;
}

function findPujaByIdOrSlug(idOrSlug: string): KashiPuja | undefined {
  const clean = decodeURIComponent(idOrSlug || '').trim().toLowerCase();
  if (!clean) return undefined;

  return KASHI_PUJAS.find(
    (p) =>
      p.id.toLowerCase() === clean ||
      toPujaSlug(p).toLowerCase() === clean
  );
}

function parseLocationToState(): {
  tab: TabKey;
  pujaId: string | undefined;
} {
  const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const parts = rawPath.split('/').filter(Boolean);

  if (parts.length === 0) {
    return { tab: 'home', pujaId: undefined };
  }
  if (parts[0] === 'puja' && parts[1]) {
    const matched = findPujaByIdOrSlug(parts[1]);
    return { tab: 'puja', pujaId: matched ? matched.id : parts[1] };
  }
  if (parts[0] === 'puja') {
    return { tab: 'puja', pujaId: undefined };
  }
  if (parts[0] === 'booking') {
    return { tab: 'booking', pujaId: undefined };
  }
  if (parts[0] === 'contact') {
    return { tab: 'contact', pujaId: undefined };
  }
  return { tab: 'home', pujaId: undefined };
}

function setMetaDescription(content: string) {
  let tag = document.querySelector('meta[name="description"]');
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', 'description');
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function App() {
  const initialState = parseLocationToState();

  const [language, setLanguage] = useState<Language>('hi');
  const [currentTab, setCurrentTabState] = useState<TabKey>(initialState.tab);
  const [preselectedPujaId, setPreselectedPujaId] = useState<string | undefined>(
    undefined
  );
  const [selectedPujaId, setSelectedPujaId] = useState<string | undefined>(
    initialState.pujaId
  );
  const [isAstrologyOpen, setIsAstrologyOpen] = useState(false);

  const syncUrl = useCallback((path: string, replace = false) => {
    if (window.location.pathname === path) return;
    if (replace) {
      window.history.replaceState({}, '', path);
    } else {
      window.history.pushState({}, '', path);
    }
  }, []);

  const handleBookPuja = useCallback(
    (pujaId: string) => {
      setPreselectedPujaId(pujaId);
      setCurrentTabState('booking');
      setSelectedPujaId(undefined);
      syncUrl('/booking');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [syncUrl]
  );

  const handleOpenPujaDetail = useCallback(
    (pujaId: string) => {
      setSelectedPujaId(pujaId);
      setCurrentTabState('puja');
      const puja = KASHI_PUJA_BY_ID[pujaId];
      syncUrl(
        puja ? getPujaUrlPath(puja) : `/puja/${encodeURIComponent(pujaId)}`
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [syncUrl]
  );

  const handleBackToPujas = useCallback(() => {
    setSelectedPujaId(undefined);
    setCurrentTabState('puja');
    syncUrl('/puja');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [syncUrl]);

  const handleNavigate = useCallback(
    (tab: TabKey) => {
      setCurrentTabState(tab);
      setSelectedPujaId(undefined);
      const pathMap: Record<TabKey, string> = {
        home: '/',
        puja: '/puja',
        booking: '/booking',
        contact: '/contact',
      };
      syncUrl(pathMap[tab]);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [syncUrl]
  );

  useEffect(() => {
    const onPopState = () => {
      const next = parseLocationToState();
      setCurrentTabState(next.tab);
      setSelectedPujaId(next.pujaId);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const activePuja = selectedPujaId
      ? KASHI_PUJA_BY_ID[selectedPujaId]
      : undefined;

    if (activePuja) {
      document.title =
        language === 'hi'
          ? `${activePuja.nameHi} | Kashi Pujas`
          : `${activePuja.nameEn} | Kashi Pujas`;
      setMetaDescription(
        language === 'hi' ? activePuja.summaryHi : activePuja.summaryEn
      );
      return;
    }

    const pageMeta: Record<TabKey, { title: string; desc: string }> = {
      home: {
        title: 'Kashi Pujas — काशी वैदिक पूजा एवं अनुष्ठान सेवा',
        desc: 'काशी (वाराणसी) में शास्त्रोक्त वैदिक पूजा, रुद्राभिषेक, दोष निवारण, संस्कार और ऑनलाइन लाइव संकल्प सेवाएँ।',
      },
      puja: {
        title: 'पूजा सेवाएँ | Kashi Pujas',
        desc: 'काशी की सभी वैदिक पूजाओं व अनुष्ठानों की सूची, विवरण और बुकिंग जानकारी।',
      },
      booking: {
        title: 'पूजा बुकिंग | Kashi Pujas',
        desc: 'अपनी पसंदीदा काशी पूजा या अनुष्ठान के लिए संकल्प व बुकिंग अनुरोध भेजें।',
      },
      contact: {
        title: 'संपर्क करें | Kashi Pujas',
        desc: 'आचार्य परामर्श, पूजा मार्गदर्शन और संपर्क विवरण — Kashi Pujas।',
      },
    };

    document.title = pageMeta[currentTab].title;
    setMetaDescription(pageMeta[currentTab].desc);
  }, [currentTab, selectedPujaId, language]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF9] text-[#2C1810]">
      <Navbar
        currentTab={currentTab}
        setCurrentTab={handleNavigate}
        language={language}
        setLanguage={setLanguage}
        onOpenAstrology={() => setIsAstrologyOpen(true)}
        onOpenPujaDetail={handleOpenPujaDetail}
        onBookPuja={handleBookPuja}
      />

      <main className="flex-1">
        {currentTab === 'home' && (
          <HomePage
            language={language}
            onNavigate={handleNavigate}
            onOpenAstrology={() => setIsAstrologyOpen(true)}
          />
        )}

        {currentTab === 'puja' && (
          <>
            {selectedPujaId ? (
              <PujaDetailPage
                pujaId={selectedPujaId}
                language={language}
                onBack={handleBackToPujas}
                onBookPuja={handleBookPuja}
              />
            ) : (
              <PujaPage
                language={language}
                onBookPuja={handleBookPuja}
                onOpenAstrology={() => setIsAstrologyOpen(true)}
                onOpenPujaDetail={handleOpenPujaDetail}
              />
            )}
          </>
        )}

        {currentTab === 'booking' && (
          <BookingPage
            language={language}
            preselectedPujaId={preselectedPujaId}
            onPujaBookedClear={() => setPreselectedPujaId(undefined)}
          />
        )}

        {currentTab === 'contact' && <ContactPage language={language} />}
      </main>

      <Footer
        language={language}
        onNavigate={handleNavigate}
        onOpenAstrology={() => setIsAstrologyOpen(true)}
      />

      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        <button
          onClick={() => setIsAstrologyOpen(true)}
          className="flex items-center gap-2 bg-[#5E141D] hover:bg-[#3F0B12] text-amber-200 px-4 py-2.5 rounded-full shadow-lg border border-amber-500/40 text-xs sm:text-sm font-semibold transition-all hover:scale-105 active:scale-95 cursor-pointer"
          title="Vedic AI Astrology Consultation"
        >
          <Sparkles className="w-4 h-4 text-[#D96800]" />
          <span>{language === 'hi' ? 'ज्योतिष AI' : 'Vedic AI'}</span>
        </button>

        <a
          href="https://wa.me/918210803558?text=%E0%A4%B9%E0%A4%B0%20%E0%A4%B9%E0%A4%B0%20%E0%A4%AE%E0%A4%B9%E0%A4%BE%E0%A4%A6%E0%A5%87%E0%A4%B5!%20%E0%A4%86%E0%A4%9A%E0%A4%BE%E0%A4%B0%E0%A5%8D%E0%A4%AF%20%E0%A4%AF%E0%A5%8B%E0%A4%97%E0%A5%87%E0%A4%B6%20%E0%A4%89%E0%A4%AA%E0%A4%BE%E0%A4%A7%E0%A5%8D%E0%A4%AF%E0%A4%BE%E0%A4%AF%20%E0%A4%9C%E0%A5%80%20%E0%A4%B8%E0%A5%87%20%E0%A4%AA%E0%A5%82%E0%A4%9C%E0%A4%BE%20%E0%A4%B5%E0%A4%85%E0%A4%A8%E0%A5%81%E0%A4%B7%E0%A5%8D%E0%A4%A0%E0%A4%BE%E0%A4%A8%20%E0%A4%AA%E0%A4%B0%E0%A4%BE%E0%A4%AE%E0%A4%B0%E0%A5%8D%E0%A4%B6%20%E0%A4%B9%E0%A5%87%E0%A4%A4%E0%A5%81%E0%A5%A4"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white p-3 sm:px-4 sm:py-3 rounded-full shadow-xl transition-all hover:scale-105 active:scale-95"
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="hidden sm:inline text-xs sm:text-sm font-bold">
            {language === 'hi' ? 'व्हाट्सएप संपर्क' : 'Chat on WhatsApp'}
          </span>
        </a>
      </div>

      <AstrologyAssistant
        isOpen={isAstrologyOpen}
        onClose={() => setIsAstrologyOpen(false)}
        language={language}
        onSelectPujaForBooking={(id) => {
          setIsAstrologyOpen(false);
          handleBookPuja(id);
        }}
      />
    </div>
  );
}