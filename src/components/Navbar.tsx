import React, { useMemo, useRef, useState } from 'react';
import {
  Phone,
  MessageCircle,
  Menu,
  X,
  Sparkles,
  ChevronDown,
  ChevronRight,
  BookOpen,
  CalendarCheck,
  Search,
} from 'lucide-react';
import { Language, TRANSLATIONS } from '../data/translations.ts';
import {
  KASHI_PUJA_CATEGORIES,
  KASHI_PUJAS,
  KashiPuja,
} from '../data/kashiPujas.ts';

interface PujaSubGroup {
  key: string;
  titleHi: string;
  titleEn: string;
  match: (puja: KashiPuja) => boolean;
}

const CATEGORY_SUBGROUPS: Record<
  KashiPuja['categoryKey'],
  PujaSubGroup[]
> = {
  'rudra-shiva': [
    {
      key: 'sub-kashi',
      titleHi: 'काशी (Kashi)',
      titleEn: 'Kashi',
      match: (p) =>
        p.nameHi.startsWith('काशी') || p.nameEn.startsWith('Kashi'),
    },
    {
      key: 'sub-rudra',
      titleHi: 'रुद्र (Rudra)',
      titleEn: 'Rudra',
      match: (p) =>
        p.nameHi.startsWith('रुद्र') || p.nameEn.startsWith('Rudra'),
    },
    {
      key: 'sub-shiv',
      titleHi: 'शिव (Shiv)',
      titleEn: 'Shiv',
      match: (p) =>
        p.nameHi.startsWith('शिव') || p.nameEn.startsWith('Shiv'),
    },
    {
      key: 'sub-other-shiva',
      titleHi: 'महामृत्युंजय एवं विशेष शिव',
      titleEn: 'Mahamrityunjaya & Special Shiva',
      match: () => true,
    },
  ],
  'tirtha-dosha': [
    {
      key: 'sub-shraddha-tarpan',
      titleHi: 'श्राद्ध एवं पितृ तर्पण',
      titleEn: 'Shraddha & Pitru Tarpan',
      match: (p) =>
        p.nameHi.includes('श्राद्ध') ||
        p.nameHi.includes('तर्पण') ||
        p.nameHi.includes('पितृ'),
    },
    {
      key: 'sub-narayan-pind',
      titleHi: 'नारायण बलि एवं पिंडदान',
      titleEn: 'Narayan Bali & Pind Daan',
      match: (p) =>
        p.nameHi.includes('नारायण') || p.nameHi.includes('पिंड'),
    },
    {
      key: 'sub-kaal-dosha',
      titleHi: 'कालसर्प, मंगल भात एवं दोष शांति',
      titleEn: 'Kaal Sarp, Mangal Bhat & Dosha',
      match: (p) =>
        p.nameHi.includes('कालसर्प') ||
        p.nameHi.includes('मंगल भात') ||
        p.nameHi.includes('दोष'),
    },
    {
      key: 'sub-navagraha-graha',
      titleHi: 'नवग्रह एवं ग्रह शांति',
      titleEn: 'Navagraha & Graha Shanti',
      match: () => true,
    },
  ],
  'devi-shakti': [
    {
      key: 'sub-devi-annapurna',
      titleHi: 'माँ अन्नपूर्णा, दुर्गा एवं देवी',
      titleEn: 'Maa Annapurna, Durga & Devi',
      match: (p) =>
        p.nameHi.includes('अन्नपूर्णा') ||
        p.nameHi.includes('विशालाक्षी') ||
        p.nameHi.includes('दुर्गा') ||
        p.nameHi.includes('चंडी') ||
        p.nameHi.includes('संकठा') ||
        p.nameHi.includes('देवी') ||
        p.nameHi.includes('कन्या'),
    },
    {
      key: 'sub-bhairav',
      titleHi: 'काल भैरव एवं बटुक भैरव',
      titleEn: 'Kaal Bhairav & Batuk Bhairav',
      match: (p) => p.nameHi.includes('भैरव'),
    },
    {
      key: 'sub-hanuman-sundarkand',
      titleHi: 'हनुमान एवं सुंदरकांड पाठ',
      titleEn: 'Hanuman & Sundarkand Path',
      match: (p) =>
        p.nameHi.includes('हनुमान') ||
        p.nameHi.includes('हनुमत') ||
        p.nameHi.includes('सुंदरकांड'),
    },
    {
      key: 'sub-ganesh-lakshmi-saraswati',
      titleHi: 'गणेश, लक्ष्मी, सरस्वती एवं अन्य',
      titleEn: 'Ganesh, Lakshmi, Saraswati & Others',
      match: () => true,
    },
  ],
  'griha-online': [
    {
      key: 'sub-griha-vastu',
      titleHi: 'गृह प्रवेश, वास्तु एवं भूमि',
      titleEn: 'Griha Pravesh, Vastu & Bhumi',
      match: (p) =>
        p.nameHi.includes('गृह') ||
        p.nameHi.includes('वास्तु') ||
        p.nameHi.includes('भूमि') ||
        p.nameHi.includes('उद्घाटन'),
    },
    {
      key: 'sub-sanskar-mangalik',
      titleHi: 'संस्कार, कथा एवं मांगलिक',
      titleEn: 'Sanskars, Katha & Mangalik',
      match: (p) =>
        p.nameHi.includes('संस्कार') ||
        p.nameHi.includes('सत्यनारायण') ||
        p.nameHi.includes('विवाह') ||
        p.nameHi.includes('जन्मदिन'),
    },
    {
      key: 'sub-ganga-sankalp',
      titleHi: 'काशी गंगा आरती एवं दीपदान',
      titleEn: 'Kashi Ganga Aarti & Deepdaan',
      match: (p) => p.nameHi.includes('गंगा'),
    },
    {
      key: 'sub-online-live',
      titleHi: 'ऑनलाइन (Live) एवं विशेष संकल्प',
      titleEn: 'Online (Live) & Special Sankalp',
      match: () => true,
    },
  ],
};

function getSubGroupsWithPujas(categoryKey: KashiPuja['categoryKey']) {
  const categoryPujas = KASHI_PUJAS.filter((p) => p.categoryKey === categoryKey);
  const specs = CATEGORY_SUBGROUPS[categoryKey];
  const assignedIds = new Set<string>();

  return specs.map((spec, index) => {
    const isLast = index === specs.length - 1;
    const matched = categoryPujas.filter((p) => {
      if (assignedIds.has(p.id)) return false;
      if (isLast || spec.match(p)) {
        assignedIds.add(p.id);
        return true;
      }
      return false;
    });

    return {
      key: spec.key,
      titleHi: spec.titleHi,
      titleEn: spec.titleEn,
      pujas: matched,
    };
  });
}

interface NavbarProps {
  currentTab: 'home' | 'puja' | 'booking' | 'contact';
  setCurrentTab: (tab: 'home' | 'puja' | 'booking' | 'contact') => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  onOpenAstrology: () => void;
  onOpenPujaDetail: (pujaId: string) => void;
  onBookPuja: (pujaId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  language,
  setLanguage,
  onOpenAstrology,
  onOpenPujaDetail,
  onBookPuja,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pujaMenuOpen, setPujaMenuOpen] = useState(false);
  const [hoveredCategoryKey, setHoveredCategoryKey] =
    useState<KashiPuja['categoryKey'] | null>(null);
  const [hoveredSubGroupKey, setHoveredSubGroupKey] = useState<string | null>(
    null
  );
  const [hoveredPujaId, setHoveredPujaId] = useState<string | null>(null);
  const [mobileExpandedCat, setMobileExpandedCat] = useState<string | null>(null);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const closeTimerRef = useRef<number | null>(null);
  const t = TRANSLATIONS[language];

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openFlyout = () => {
    clearCloseTimer();
    setPujaMenuOpen(true);
  };

  const scheduleCloseFlyout = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setPujaMenuOpen(false);
      setHoveredCategoryKey(null);
      setHoveredSubGroupKey(null);
      setHoveredPujaId(null);
    }, 220);
  };

  const resetFlyoutImmediate = () => {
    clearCloseTimer();
    setPujaMenuOpen(false);
    setHoveredCategoryKey(null);
    setHoveredSubGroupKey(null);
    setHoveredPujaId(null);
  };

  const subGroups = useMemo(() => {
    if (!hoveredCategoryKey) return [];
    return getSubGroupsWithPujas(hoveredCategoryKey);
  }, [hoveredCategoryKey]);

  const activeSubGroup = useMemo(() => {
    if (!hoveredSubGroupKey) return null;
    return subGroups.find((sg) => sg.key === hoveredSubGroupKey) || null;
  }, [subGroups, hoveredSubGroupKey]);

  const activePuja = useMemo<KashiPuja | null>(() => {
    if (!activeSubGroup || !hoveredPujaId) return null;
    return activeSubGroup.pujas.find((p) => p.id === hoveredPujaId) || null;
  }, [activeSubGroup, hoveredPujaId]);

  const searchResults = useMemo<KashiPuja[]>(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) {
      return KASHI_PUJAS.slice(0, 12);
    }
    return KASHI_PUJAS.filter(
      (p) =>
        p.nameHi.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.summaryHi.toLowerCase().includes(q) ||
        p.summaryEn.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  const openSearchModal = () => {
    setSearchTerm('');
    setSearchOpen(true);
    setMobileMenuOpen(false);
    resetFlyoutImmediate();
  };

  const closeSearchModal = () => {
    setSearchOpen(false);
    setSearchTerm('');
  };

  const handleNavClick = (tab: 'home' | 'puja' | 'booking' | 'contact') => {
    setCurrentTab(tab);
    setMobileMenuOpen(false);
    resetFlyoutImmediate();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAbout = (pujaId: string) => {
    resetFlyoutImmediate();
    closeSearchModal();
    setMobileMenuOpen(false);
    onOpenPujaDetail(pujaId);
  };

  const handleSelectBookNow = (pujaId: string) => {
    resetFlyoutImmediate();
    closeSearchModal();
    setMobileMenuOpen(false);
    onBookPuja(pujaId);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#FFFDF9]/95 backdrop-blur-md border-b border-[#E8DFD0] shadow-xs">
        <div className="bg-[#5E141D] text-[#FAF6ED] px-4 py-1.5 text-xs text-center border-b border-[#3F0B12] flex items-center justify-between max-w-7xl mx-auto">
          <div className="hidden sm:flex items-center gap-2 text-amber-200/90 font-medium text-xs">
            <span className="text-amber-400">ॐ</span>
            <span>{t.brand.om}</span>
            <span className="text-amber-400/50">·</span>
            <span>{t.brand.city}</span>
          </div>
          <div className="flex items-center justify-center sm:justify-end gap-3 sm:gap-4 w-full sm:w-auto text-xs">
            <a
              href="tel:+918210803558"
              className="flex items-center gap-1.5 hover:text-amber-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-mono tabular-nums">+91 8210803558</span>
            </a>
            <span className="text-amber-400/50">·</span>
            <a
              href="https://wa.me/918210803558?text=%E0%A4%B9%E0%A4%B0%20%E0%A4%B9%E0%A4%B0%20%E0%A4%AE%E0%A4%B9%E0%A4%BE%E0%A4%A6%E0%A5%87%E0%A4%B5!%20%E0%A4%86%E0%A4%9A%E0%A4%BE%E0%A4%B0%E0%A5%8D%E0%A4%AF%20%E0%A4%AF%E0%A5%8B%E0%A4%97%E0%A5%87%E0%A4%B6%20%E0%A4%89%E0%A4%AA%E0%A4%BE%E0%A4%A7%E0%A5%8D%E0%A4%AF%E0%A4%BE%E0%A4%AF%20%E0%A4%9C%E0%A5%80%20%E0%A4%B8%E0%A5%87%20%E0%A4%AA%E0%A5%82%E0%A4%9C%E0%A4%BE%20%E0%A4%B5%E0%A4%85%E0%A4%A8%E0%A5%81%E0%A4%B7%E0%A5%8D%E0%A4%A0%E0%A4%BE%E0%A4%A8%20%E0%A4%AA%E0%A4%B0%E0%A4%BE%E0%A4%AE%E0%A4%B0%E0%A5%8D%E0%A4%B6%20%E0%A4%B9%E0%A5%87%E0%A4%A4%E0%A5%81%E0%A5%A4"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-emerald-300 hover:text-emerald-200 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
            <span className="text-amber-400/50">·</span>

            <button
              type="button"
              onClick={openSearchModal}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-500/20 hover:bg-amber-500/35 text-amber-200 hover:text-white border border-amber-400/30 text-xs font-medium transition-colors cursor-pointer"
              aria-label={language === 'hi' ? 'पूजा खोजें' : 'Search Pujas'}
            >
              <Search className="w-3.5 h-3.5 text-amber-300" />
              <span>{language === 'hi' ? 'खोजें' : 'Search'}</span>
            </button>

            <span className="text-amber-400/50">·</span>

            <div className="flex items-center bg-black/25 rounded px-1 py-0.5">
              <button
                onClick={() => setLanguage('hi')}
                className={`px-1.5 py-0.5 text-xs rounded transition-colors ${
                  language === 'hi'
                    ? 'bg-[#D96800] text-white font-semibold'
                    : 'text-amber-200/70 hover:text-white'
                }`}
              >
                हिन्दी
              </button>
              <span className="text-amber-400/30 px-0.5">|</span>
              <button
                onClick={() => setLanguage('en')}
                className={`px-1.5 py-0.5 text-xs rounded transition-colors ${
                  language === 'en'
                    ? 'bg-[#D96800] text-white font-semibold'
                    : 'text-amber-200/70 hover:text-white'
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-8 h-20">
            <button
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-3 text-left shrink-0 group focus:outline-none"
            >
              <div className="w-11 h-11 rounded-lg bg-gradient-to-br from-[#D96800] to-[#5E141D] flex items-center justify-center text-amber-200 shadow-xs border border-amber-500/30">
                <span className="font-vedic text-2xl font-bold">ॐ</span>
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-[#5E141D] font-vedic block leading-tight">
                  {t.brand.name}
                </span>
                <span className="text-xs text-[#8B4513] block font-medium">
                  {t.brand.sub}
                </span>
              </div>
            </button>

            <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#4A2E1B]">
              <button
                onClick={() => handleNavClick('home')}
                className={`transition-colors py-1 hover:text-[#D96800] whitespace-nowrap shrink-0 cursor-pointer ${
                  currentTab === 'home'
                    ? 'text-[#D96800] border-b-2 border-[#D96800]'
                    : ''
                }`}
              >
                {t.nav.home}
              </button>

              {/* Cascading Flyout Menu — stays open smoothly across all 4 columns */}
              <div
                className="relative"
                onMouseEnter={openFlyout}
                onMouseLeave={scheduleCloseFlyout}
              >
                <button
                  type="button"
                  onClick={() => handleNavClick('puja')}
                  className={`inline-flex items-center gap-1 transition-colors py-2 px-2.5 rounded-t-md hover:text-[#D96800] whitespace-nowrap shrink-0 cursor-pointer ${
                    pujaMenuOpen
                      ? 'bg-[#D96800] text-white hover:text-white'
                      : currentTab === 'puja'
                      ? 'text-[#D96800] border-b-2 border-[#D96800]'
                      : ''
                  }`}
                >
                  <span>{t.nav.pujas}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      pujaMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {pujaMenuOpen && (
                  <div
                    className="absolute left-0 top-full pt-0 z-50 flex items-start shadow-2xl"
                    onMouseEnter={clearCloseTimer}
                    onMouseLeave={scheduleCloseFlyout}
                  >
                    {/* Column 1: 4 Main Categories */}
                    <div className="w-60 bg-[#F7F1E5] border border-[#D9C7A8] divide-y divide-[#E4D5BC] shrink-0">
                      {KASHI_PUJA_CATEGORIES.map((category, index) => {
                        const isCatActive = category.key === hoveredCategoryKey;
                        return (
                          <button
                            key={category.key}
                            type="button"
                            onMouseEnter={() => {
                              setHoveredCategoryKey(category.key);
                              setHoveredSubGroupKey(null);
                              setHoveredPujaId(null);
                            }}
                            onClick={() => handleNavClick('puja')}
                            className={`w-full text-left px-3.5 py-2.5 text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                              isCatActive
                                ? 'bg-[#5E141D] text-amber-100'
                                : 'text-[#2C1810] hover:bg-amber-200/60'
                            }`}
                          >
                            <span>
                              {index + 1}.{' '}
                              {language === 'hi'
                                ? category.titleHi
                                : category.titleEn}
                            </span>
                            <ChevronRight className="w-4 h-4 shrink-0" />
                          </button>
                        );
                      })}
                    </div>

                    {/* Column 2: Sub-groups of hovered Category */}
                    {hoveredCategoryKey && subGroups.length > 0 && (
                      <div className="w-60 bg-white border-y border-r border-[#D9C7A8] divide-y divide-[#EFE5D4] shrink-0">
                        {subGroups.map((sg, idx) => {
                          const isSubActive = sg.key === hoveredSubGroupKey;
                          return (
                            <button
                              key={sg.key}
                              type="button"
                              onMouseEnter={() => {
                                setHoveredSubGroupKey(sg.key);
                                setHoveredPujaId(null);
                              }}
                              onClick={() => handleNavClick('puja')}
                              className={`w-full text-left px-3.5 py-2.5 text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                isSubActive
                                  ? 'bg-[#D96800] text-white font-semibold'
                                  : 'text-[#2C1810] hover:bg-amber-50'
                              }`}
                            >
                              <span>
                                {idx + 1}.{' '}
                                {language === 'hi' ? sg.titleHi : sg.titleEn}
                              </span>
                              <ChevronRight className="w-4 h-4 shrink-0" />
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Column 3: Pujas inside hovered Sub-group */}
                    {activeSubGroup && (
                      <div className="w-72 max-h-[72vh] overflow-y-auto bg-white border-y border-r border-[#D9C7A8] divide-y divide-[#EFE5D4] shrink-0">
                        {activeSubGroup.pujas.map((puja, idx) => {
                          const isPujaActive = puja.id === hoveredPujaId;
                          return (
                            <button
                              key={puja.id}
                              type="button"
                              onMouseEnter={() => setHoveredPujaId(puja.id)}
                              onClick={() => handleSelectAbout(puja.id)}
                              className={`w-full text-left px-3.5 py-2 text-xs font-medium flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                isPujaActive
                                  ? 'bg-[#5E141D] text-amber-100 font-semibold'
                                  : 'text-[#2C1810] hover:bg-amber-50'
                              }`}
                            >
                              <span>
                                {idx + 1}.{' '}
                                {language === 'hi' ? puja.nameHi : puja.nameEn}
                              </span>
                              <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Column 4: About & Book Now for hovered Puja */}
                    {activePuja && (
                      <div className="w-56 bg-gradient-to-b from-[#FFF8EB] to-[#FFFDF9] border-y border-r border-[#D9C7A8] p-3 space-y-2 shrink-0">
                        <div className="text-[11px] font-bold text-[#5E141D] border-b border-[#E8DFD0] pb-1.5 leading-snug">
                          {language === 'hi'
                            ? activePuja.nameHi
                            : activePuja.nameEn}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSelectAbout(activePuja.id)}
                          className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold bg-amber-100/80 text-[#5E141D] hover:bg-amber-200 flex items-center gap-2 transition-colors cursor-pointer"
                        >
                          <BookOpen className="w-4 h-4 text-[#D96800] shrink-0" />
                          <span>
                            {language === 'hi'
                              ? 'About (पूजा विवरण)'
                              : 'About Puja'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectBookNow(activePuja.id)}
                          className="w-full text-left px-3 py-2 rounded-lg text-xs font-bold bg-[#5E141D] text-amber-50 hover:bg-[#3F0B12] flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                        >
                          <CalendarCheck className="w-4 h-4 text-amber-300 shrink-0" />
                          <span>
                            {language === 'hi'
                              ? 'Book Now (बुक करें)'
                              : 'Book Now'}
                          </span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <button
                onClick={() => handleNavClick('booking')}
                className={`transition-colors py-1 hover:text-[#D96800] whitespace-nowrap shrink-0 cursor-pointer ${
                  currentTab === 'booking'
                    ? 'text-[#D96800] border-b-2 border-[#D96800]'
                    : ''
                }`}
              >
                {t.nav.booking}
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAstrology();
                }}
                className="flex items-center gap-1.5 text-[#5E141D] hover:text-[#D96800] transition-colors py-1 whitespace-nowrap shrink-0 font-medium cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#D96800]" />
                <span>{t.nav.astrology}</span>
              </button>

              <button
                onClick={() => handleNavClick('contact')}
                className={`transition-colors py-1 hover:text-[#D96800] whitespace-nowrap shrink-0 cursor-pointer ${
                  currentTab === 'contact'
                    ? 'text-[#D96800] border-b-2 border-[#D96800]'
                    : ''
                }`}
              >
                {t.nav.contact}
              </button>
            </nav>

            <div className="hidden sm:flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={openSearchModal}
                className="p-2.5 text-[#5E141D] hover:text-[#D96800] bg-amber-50 hover:bg-amber-100 border border-[#E8DFD0] rounded-lg transition-colors cursor-pointer"
                title={language === 'hi' ? 'पूजा खोजें' : 'Search Pujas'}
                aria-label={language === 'hi' ? 'पूजा खोजें' : 'Search Pujas'}
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                onClick={() => handleNavClick('booking')}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#D96800] hover:bg-[#B75300] active:scale-98 rounded-lg shadow-sm transition-all whitespace-nowrap shrink-0 flex items-center gap-2 cursor-pointer"
              >
                <span>{t.nav.bookNow}</span>
              </button>
            </div>

            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={openSearchModal}
                className="p-2 text-[#5E141D] bg-amber-50 rounded-lg border border-amber-200 cursor-pointer"
                aria-label={language === 'hi' ? 'पूजा खोजें' : 'Search Pujas'}
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                onClick={() => onOpenAstrology()}
                className="p-2 text-[#D96800] bg-amber-50 rounded-lg border border-amber-200"
                aria-label="Astrology AI"
              >
                <Sparkles className="w-5 h-5" />
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-[#5E141D] hover:bg-amber-100/50 rounded-lg focus:outline-none"
                aria-label="Open menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FFFDF9] border-b border-[#E8DFD0] px-4 pt-3 pb-6 space-y-3 shadow-lg max-h-[85vh] overflow-y-auto">
            <div className="flex flex-col gap-2 text-base font-medium text-[#4A2E1B]">
              <button
                onClick={() => handleNavClick('home')}
                className={`text-left px-3 py-2 rounded-md ${
                  currentTab === 'home'
                    ? 'bg-amber-100/70 text-[#D96800] font-bold'
                    : ''
                }`}
              >
                {t.nav.home}
              </button>

              <div className="rounded-lg border border-[#E8DFD0] bg-amber-50/40 overflow-hidden">
                <button
                  type="button"
                  onClick={() => handleNavClick('puja')}
                  className={`w-full text-left px-3 py-2 font-bold flex items-center justify-between ${
                    currentTab === 'puja' ? 'text-[#D96800]' : 'text-[#5E141D]'
                  }`}
                >
                  <span>{t.nav.pujas}</span>
                  <span className="text-xs font-normal underline">
                    {language === 'hi' ? 'सभी (101) देखें' : 'All (101)'}
                  </span>
                </button>

                <div className="divide-y divide-[#E8DFD0] border-t border-[#E8DFD0]">
                  {KASHI_PUJA_CATEGORIES.map((cat) => {
                    const expanded = mobileExpandedCat === cat.key;
                    const groups = getSubGroupsWithPujas(cat.key);
                    return (
                      <div key={cat.key} className="bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpandedCat(expanded ? null : cat.key)
                          }
                          className="w-full text-left px-3.5 py-2.5 text-sm font-semibold text-[#2C1810] flex items-center justify-between"
                        >
                          <span>
                            {language === 'hi' ? cat.titleHi : cat.titleEn}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              expanded ? 'rotate-180 text-[#D96800]' : ''
                            }`}
                          />
                        </button>

                        {expanded && (
                          <div className="bg-[#FFFDF9] px-3.5 py-2.5 space-y-3 border-t border-[#F0E6D6]">
                            {groups.map((grp) => (
                              <div key={grp.key} className="space-y-1">
                                <div className="text-xs font-bold text-[#5E141D]">
                                  {language === 'hi'
                                    ? grp.titleHi
                                    : grp.titleEn}
                                </div>
                                {grp.pujas.map((puja) => (
                                  <div
                                    key={puja.id}
                                    className="flex items-center justify-between gap-2 py-1 pl-2 text-sm"
                                  >
                                    <button
                                      type="button"
                                      onClick={() => handleSelectAbout(puja.id)}
                                      className="text-left text-[#1D4ED8] font-medium hover:underline"
                                    >
                                      {language === 'hi'
                                        ? puja.nameHi
                                        : puja.nameEn}
                                    </button>
                                    <div className="flex items-center gap-1.5 shrink-0">
                                      <button
                                        type="button"
                                        onClick={() => handleSelectAbout(puja.id)}
                                        className="text-xs px-2 py-1 rounded border border-amber-900/20 text-[#5E141D] font-semibold"
                                      >
                                        About
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() => handleSelectBookNow(puja.id)}
                                        className="text-xs px-2.5 py-1 rounded bg-[#5E141D] text-amber-50 font-semibold"
                                      >
                                        Book Now
                                      </button>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={() => handleNavClick('booking')}
                className={`text-left px-3 py-2 rounded-md ${
                  currentTab === 'booking'
                    ? 'bg-amber-100/70 text-[#D96800] font-bold'
                    : ''
                }`}
              >
                {t.nav.booking}
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAstrology();
                }}
                className="text-left px-3 py-2 rounded-md flex items-center justify-between text-[#5E141D] font-semibold bg-amber-50 border border-amber-200/80"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#D96800]" />
                  {t.nav.astrology}
                </span>
                <span className="text-xs bg-[#D96800] text-white px-2 py-0.5 rounded">
                  AI
                </span>
              </button>

              <button
                onClick={() => handleNavClick('contact')}
                className={`text-left px-3 py-2 rounded-md ${
                  currentTab === 'contact'
                    ? 'bg-amber-100/70 text-[#D96800] font-bold'
                    : ''
                }`}
              >
                {t.nav.contact}
              </button>
            </div>

            <div className="pt-2 border-t border-[#E8DFD0] flex flex-col gap-2">
              <button
                onClick={() => handleNavClick('booking')}
                className="w-full py-3 text-center font-bold text-white bg-[#D96800] rounded-lg shadow-sm"
              >
                {t.nav.bookNow}
              </button>
              <div className="flex items-center justify-center gap-3 pt-2 text-sm text-[#8B4513]">
                <a
                  href="tel:+918210803558"
                  className="flex items-center gap-1 hover:text-[#5E141D]"
                >
                  <Phone className="w-4 h-4 text-[#D96800]" />
                  <span>+91 8210803558</span>
                </a>
                <span>·</span>
                <a
                  href="https://wa.me/918210803558"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-emerald-700 hover:text-emerald-800"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={closeSearchModal}
        >
          <div
            className="w-full max-w-2xl bg-[#FFFDF9] rounded-2xl border border-[#D9C7A8] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-[#E8DFD0] flex items-center gap-3 bg-white">
              <Search className="w-5 h-5 text-[#5E141D] shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={
                  language === 'hi'
                    ? 'कोई भी पूजा खोजें (जैसे रुद्राभिषेक, श्राद्ध, कालसर्प, वास्तु)...'
                    : 'Search any puja (e.g., Rudrabhishek, Shraddha, Kaal Sarp, Vastu)...'
                }
                className="w-full text-sm sm:text-base bg-transparent text-[#2C1810] focus:outline-none"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="text-xs text-[#7C4D35] hover:text-[#5E141D] px-2 py-1 cursor-pointer"
                >
                  {language === 'hi' ? 'साफ़ करें' : 'Clear'}
                </button>
              )}
              <button
                type="button"
                onClick={closeSearchModal}
                className="p-1.5 rounded-lg text-[#5E141D] hover:bg-amber-100/70 cursor-pointer"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#EFE5D4]">
              {searchResults.length === 0 ? (
                <div className="p-8 text-center text-sm text-[#5C3A28]">
                  {language === 'hi'
                    ? 'इस नाम से कोई पूजा नहीं मिली।'
                    : 'No puja found matching your search.'}
                </div>
              ) : (
                searchResults.map((puja) => (
                  <div
                    key={puja.id}
                    className="px-4 py-3 hover:bg-amber-50/70 flex items-center justify-between gap-3"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => handleSelectAbout(puja.id)}
                        className="text-left text-sm sm:text-base font-bold text-[#1D4ED8] hover:text-[#5E141D] hover:underline cursor-pointer"
                      >
                        {language === 'hi' ? puja.nameHi : puja.nameEn}
                      </button>
                      <div className="text-xs text-[#6E4733] mt-0.5">
                        {language === 'hi' ? 'अवधि: ' : 'Duration: '}
                        {language === 'hi'
                          ? puja.durationHi
                          : puja.durationEn}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleSelectAbout(puja.id)}
                        className="px-2.5 py-1.5 rounded-lg border border-amber-900/20 text-xs font-semibold text-[#2C1810] hover:bg-amber-100 cursor-pointer"
                      >
                        About
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectBookNow(puja.id)}
                        className="px-3 py-1.5 rounded-lg bg-[#5E141D] hover:bg-[#3F0B12] text-amber-50 text-xs font-semibold cursor-pointer"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};