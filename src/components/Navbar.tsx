import React, { useMemo, useState } from 'react';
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

interface PujaColumnGroup {
  key: string;
  labelHi: string;
  labelEn: string;
  items: KashiPuja[];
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
  const [hoveredCategoryKey, setHoveredCategoryKey] = useState<string | null>(null);
  const [hoveredPujaId, setHoveredPujaId] = useState<string | null>(null);
  const [mobileExpandedCat, setMobileExpandedCat] = useState<string | null>(null);

  // Corner Search Modal state
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const t = TRANSLATIONS[language];

  const activeCategory = hoveredCategoryKey
    ? KASHI_PUJA_CATEGORIES.find((cat) => cat.key === hoveredCategoryKey) || null
    : null;

  // "काशी रुद्र एवं शिव अनुष्ठान" के लिए काशी, रुद्र, शिव और अन्य के अलग कॉलम
  const activeCategoryColumns = useMemo<PujaColumnGroup[]>(() => {
    if (!activeCategory) return [];
    const items = KASHI_PUJAS.filter((p) => p.categoryKey === activeCategory.key);

    if (activeCategory.key === 'rudra-shiva') {
      const kashiStart = items.filter(
        (p) => p.nameHi.startsWith('काशी') || p.nameEn.startsWith('Kashi')
      );
      const rudraStart = items.filter(
        (p) => p.nameHi.startsWith('रुद्र') || p.nameEn.startsWith('Rudra')
      );
      const shivStart = items.filter(
        (p) => p.nameHi.startsWith('शिव') || p.nameEn.startsWith('Shiv')
      );
      const usedIds = new Set([
        ...kashiStart.map((i) => i.id),
        ...rudraStart.map((i) => i.id),
        ...shivStart.map((i) => i.id),
      ]);
      const otherItems = items.filter((p) => !usedIds.has(p.id));

      return [
        {
          key: 'starts-kashi',
          labelHi: 'काशी से शुरू (Kashi)',
          labelEn: 'Starts with Kashi',
          items: kashiStart,
        },
        {
          key: 'starts-rudra',
          labelHi: 'रुद्र से शुरू (Rudra)',
          labelEn: 'Starts with Rudra',
          items: rudraStart,
        },
        {
          key: 'starts-shiv',
          labelHi: 'शिव से शुरू (Shiv)',
          labelEn: 'Starts with Shiv',
          items: shivStart,
        },
        {
          key: 'other-shiva',
          labelHi: 'अन्य शिव अनुष्ठान',
          labelEn: 'Other Shiva Rituals',
          items: otherItems,
        },
      ];
    }

    return [
      {
        key: activeCategory.key,
        labelHi: activeCategory.titleHi,
        labelEn: activeCategory.titleEn,
        items,
      },
    ];
  }, [activeCategory]);

  const activePuja = useMemo<KashiPuja | null>(() => {
    if (!activeCategory || !hoveredPujaId) return null;
    for (const col of activeCategoryColumns) {
      const found = col.items.find((p) => p.id === hoveredPujaId);
      if (found) return found;
    }
    return null;
  }, [activeCategory, activeCategoryColumns, hoveredPujaId]);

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

  const resetFlyout = () => {
    setPujaMenuOpen(false);
    setHoveredCategoryKey(null);
    setHoveredPujaId(null);
  };

  const openSearchModal = () => {
    setSearchTerm('');
    setSearchOpen(true);
    setMobileMenuOpen(false);
    resetFlyout();
  };

  const closeSearchModal = () => {
    setSearchOpen(false);
    setSearchTerm('');
  };

  const handleNavClick = (tab: 'home' | 'puja' | 'booking' | 'contact') => {
    setCurrentTab(tab);
    setMobileMenuOpen(false);
    resetFlyout();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDetail = (pujaId: string) => {
    resetFlyout();
    closeSearchModal();
    setMobileMenuOpen(false);
    onOpenPujaDetail(pujaId);
  };

  const handleSelectBook = (pujaId: string) => {
    resetFlyout();
    closeSearchModal();
    setMobileMenuOpen(false);
    onBookPuja(pujaId);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-[#FFFDF9]/95 backdrop-blur-md border-b border-[#E8DFD0] shadow-xs">
        {/* Sacred Top Announcement Strip */}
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

            {/* Right-Corner Search Button */}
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

            {/* Language Switcher */}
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

        {/* Main Top Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-8 h-20">
            {/* Zone 1: Brand Wordmark */}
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

            {/* Zone 2: Desktop Navigation with Cascading Flyout Dropdown */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-[#4A2E1B]">
              <button
                onClick={() => handleNavClick('home')}
                className={`transition-colors py-1 hover:text-[#D96800] whitespace-nowrap shrink-0 cursor-pointer ${
                  currentTab === 'home' ? 'text-[#D96800] border-b-2 border-[#D96800]' : ''
                }`}
              >
                {t.nav.home}
              </button>

              <div
                className="relative"
                onMouseEnter={() => setPujaMenuOpen(true)}
                onMouseLeave={resetFlyout}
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
                  <div className="absolute left-0 top-full pt-0 z-50 flex items-start shadow-2xl">
                    {/* Column 1: 4 Main Categories */}
                    <div className="w-64 bg-[#F7F1E5] border border-[#D9C7A8] divide-y divide-[#E4D5BC] shrink-0">
                      {KASHI_PUJA_CATEGORIES.map((category) => {
                        const isCatActive = category.key === hoveredCategoryKey;
                        return (
                          <button
                            key={category.key}
                            type="button"
                            onMouseEnter={() => {
                              setHoveredCategoryKey(category.key);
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
                              {language === 'hi' ? category.titleHi : category.titleEn}
                            </span>
                            <ChevronRight className="w-4 h-4 shrink-0" />
                          </button>
                        );
                      })}
                    </div>

                    {/* Column 2+: Separate Columns for Kashi, Rudra, Shiv (and other items) */}
                    {activeCategory && activeCategoryColumns.length > 0 && (
                      <div
                        className="flex items-start bg-white border-y border-r border-[#D9C7A8] divide-x divide-[#E4D5BC]"
                        onMouseLeave={() => setHoveredPujaId(null)}
                      >
                        {activeCategoryColumns.map((col) => (
                          <div
                            key={col.key}
                            className="w-60 max-h-[72vh] overflow-y-auto divide-y divide-[#EFE5D4] shrink-0"
                          >
                            {activeCategory.key === 'rudra-shiva' && (
                              <div className="px-3 py-2 bg-amber-100/80 text-[#5E141D] text-xs font-bold sticky top-0 z-10 border-b border-[#E4D5BC]">
                                {language === 'hi' ? col.labelHi : col.labelEn} (
                                {col.items.length})
                              </div>
                            )}
                            {col.items.map((puja, idx) => {
                              const isPujaActive = puja.id === hoveredPujaId;
                              return (
                                <button
                                  key={puja.id}
                                  type="button"
                                  onMouseEnter={() => setHoveredPujaId(puja.id)}
                                  onClick={() => handleSelectDetail(puja.id)}
                                  className={`w-full text-left px-3 py-2 text-xs font-medium flex items-center justify-between gap-1.5 transition-colors cursor-pointer ${
                                    isPujaActive
                                      ? 'bg-[#D96800] text-white font-semibold'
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
                        ))}
                      </div>
                    )}

                    {/* Final Column: Only Details & Actions of hovered Puja */}
                    {activePuja && (
                      <div className="w-60 bg-[#FFFDF9] border-y border-r border-[#D9C7A8] p-3.5 space-y-2.5 shrink-0">
                        <div className="border-b border-[#E8DFD0] pb-2">
                          <div className="text-xs font-bold text-[#5E141D]">
                            {language === 'hi' ? activePuja.nameHi : activePuja.nameEn}
                          </div>
                          <div className="text-[11px] text-[#6E4733] mt-0.5">
                            {language === 'hi' ? 'अवधि: ' : 'Duration: '}
                            {language === 'hi'
                              ? activePuja.durationHi
                              : activePuja.durationEn}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSelectDetail(activePuja.id)}
                          className="w-full text-left px-3 py-2 rounded text-xs font-semibold text-[#1D4ED8] hover:bg-amber-100/70 flex items-center gap-2 transition-colors cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5 shrink-0" />
                          <span>
                            {language === 'hi'
                              ? 'पूजा विवरण पेज खोलें'
                              : 'Open Puja Details'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectBook(activePuja.id)}
                          className="w-full text-left px-3 py-2 rounded text-xs font-semibold bg-[#5E141D] text-amber-50 hover:bg-[#3F0B12] flex items-center gap-2 transition-colors cursor-pointer"
                        >
                          <CalendarCheck className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                          <span>
                            {language === 'hi' ? 'पूजा बुक करें' : 'Book This Puja'}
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

            {/* Zone 3: Search + Book Now */}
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

            {/* Mobile Corner Search + Astrology + Hamburger */}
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
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FFFDF9] border-b border-[#E8DFD0] px-4 pt-3 pb-6 space-y-3 shadow-lg max-h-[85vh] overflow-y-auto">
            <div className="flex flex-col gap-2 text-base font-medium text-[#4A2E1B]">
              <button
                onClick={() => handleNavClick('home')}
                className={`text-left px-3 py-2 rounded-md ${
                  currentTab === 'home' ? 'bg-amber-100/70 text-[#D96800] font-bold' : ''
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
                    const catPujas = KASHI_PUJAS.filter((p) => p.categoryKey === cat.key);
                    return (
                      <div key={cat.key} className="bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            setMobileExpandedCat(expanded ? null : cat.key)
                          }
                          className="w-full text-left px-3.5 py-2.5 text-sm font-semibold text-[#2C1810] flex items-center justify-between"
                        >
                          <span>{language === 'hi' ? cat.titleHi : cat.titleEn}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              expanded ? 'rotate-180 text-[#D96800]' : ''
                            }`}
                          />
                        </button>

                        {expanded && (
                          <div className="bg-[#FFFDF9] px-4 py-2 space-y-1.5 border-t border-[#F0E6D6]">
                            {catPujas.map((puja) => (
                              <div
                                key={puja.id}
                                className="flex items-center justify-between gap-2 py-1 text-sm"
                              >
                                <button
                                  type="button"
                                  onClick={() => handleSelectDetail(puja.id)}
                                  className="text-left text-[#1D4ED8] font-medium hover:underline"
                                >
                                  {language === 'hi' ? puja.nameHi : puja.nameEn}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleSelectBook(puja.id)}
                                  className="text-xs px-2.5 py-1 rounded bg-[#5E141D] text-amber-50 font-semibold shrink-0"
                                >
                                  {language === 'hi' ? 'बुक करें' : 'Book'}
                                </button>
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
                  currentTab === 'booking' ? 'bg-amber-100/70 text-[#D96800] font-bold' : ''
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
                  currentTab === 'contact' ? 'bg-amber-100/70 text-[#D96800] font-bold' : ''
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
                <a href="tel:+918210803558" className="flex items-center gap-1 hover:text-[#5E141D]">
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

      {/* Instant Puja Search Modal */}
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
                        onClick={() => handleSelectDetail(puja.id)}
                        className="text-left text-sm sm:text-base font-bold text-[#1D4ED8] hover:text-[#5E141D] hover:underline cursor-pointer"
                      >
                        {language === 'hi' ? puja.nameHi : puja.nameEn}
                      </button>
                      <div className="text-xs text-[#6E4733] mt-0.5">
                        {language === 'hi' ? 'अवधि: ' : 'Duration: '}
                        {language === 'hi' ? puja.durationHi : puja.durationEn}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleSelectDetail(puja.id)}
                        className="px-2.5 py-1.5 rounded-lg border border-amber-900/20 text-xs font-semibold text-[#2C1810] hover:bg-amber-100 cursor-pointer"
                      >
                        {language === 'hi' ? 'विवरण' : 'Details'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectBook(puja.id)}
                        className="px-3 py-1.5 rounded-lg bg-[#5E141D] hover:bg-[#3F0B12] text-amber-50 text-xs font-semibold cursor-pointer"
                      >
                        {language === 'hi' ? 'बुक करें' : 'Book'}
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