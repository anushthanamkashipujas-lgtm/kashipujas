import React, { useMemo, useState } from 'react';
import { Language } from '../data/translations.ts';
import { KASHI_PUJA_CATEGORIES, KASHI_PUJAS } from '../data/kashiPujas.ts';
import { Sparkles, ChevronRight, CalendarCheck, Search } from 'lucide-react';

interface PujaPageProps {
  language: Language;
  onBookPuja: (pujaId: string) => void;
  onOpenAstrology: () => void;
  onOpenPujaDetail: (pujaId: string) => void;
}

export const PujaPage: React.FC<PujaPageProps> = ({
  language,
  onBookPuja,
  onOpenAstrology,
  onOpenPujaDetail,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    KASHI_PUJA_CATEGORIES[0].key
  );
  const [searchQuery, setSearchQuery] = useState<string>('');

  const activeCategory = useMemo(
    () =>
      KASHI_PUJA_CATEGORIES.find((c) => c.key === selectedCategory) ||
      KASHI_PUJA_CATEGORIES[0],
    [selectedCategory]
  );

  const filteredPujas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return KASHI_PUJAS.filter(
        (p) =>
          p.nameHi.toLowerCase().includes(q) ||
          p.nameEn.toLowerCase().includes(q) ||
          p.summaryHi.toLowerCase().includes(q) ||
          p.summaryEn.toLowerCase().includes(q)
      );
    }
    return KASHI_PUJAS.filter((item) => item.categoryKey === selectedCategory);
  }, [selectedCategory, searchQuery]);

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Top Heading & Search */}
      <div className="mb-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-amber-900/15 pb-5">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#2C1810]">
            {language === 'hi'
              ? 'काशी पूजा सेवाएँ (101 अनुष्ठान)'
              : 'Kashi Puja Services (101 Rituals)'}
          </h1>
          <p className="text-sm text-[#5C3A28] mt-1">
            {language === 'hi'
              ? 'बाईं ओर से श्रेणी चुनें या खोजें, और पूजा के नाम पर क्लिक करके पूरा विवरण देखें।'
              : 'Select a category on the left or search below, and click any puja title for full details.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[230px]">
            <Search className="w-4 h-4 text-[#7C4D35] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'hi' ? 'पूजा खोजें...' : 'Search puja...'}
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-amber-900/20 bg-white focus:outline-none focus:border-[#5E141D]"
            />
          </div>

          <button
            type="button"
            onClick={onOpenAstrology}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-100 hover:bg-amber-200/80 text-[#5E141D] font-semibold text-sm transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-[#D96800]" />
            <span>{language === 'hi' ? 'ज्योतिष परामर्श' : 'Astrology Help'}</span>
          </button>
        </div>
      </div>

      {/* Left 4 Categories + Right Puja List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        <aside className="lg:col-span-4 bg-white rounded-xl border border-amber-900/20 overflow-hidden shadow-sm">
          <div className="bg-[#5E141D] text-amber-50 px-4 py-3 font-bold text-sm tracking-wide flex items-center justify-between">
            <span>{language === 'hi' ? '4 मुख्य श्रेणियाँ' : '4 Main Categories'}</span>
            <span className="text-xs bg-black/25 px-2 py-0.5 rounded">
              {KASHI_PUJAS.length} {language === 'hi' ? 'पूजाएँ' : 'Pujas'}
            </span>
          </div>

          <div className="divide-y divide-amber-900/10">
            {KASHI_PUJA_CATEGORIES.map((category, index) => {
              const active = !searchQuery.trim() && category.key === selectedCategory;
              const count = KASHI_PUJAS.filter((p) => p.categoryKey === category.key).length;
              return (
                <button
                  key={category.key}
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory(category.key);
                  }}
                  className={`w-full text-left px-4 py-3.5 transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                    active
                      ? 'bg-amber-100/90 text-[#5E141D] border-l-4 border-l-[#5E141D]'
                      : 'bg-white hover:bg-amber-50/70 text-[#2C1810]'
                  }`}
                >
                  <div>
                    <div className="font-bold text-sm sm:text-base">
                      {index + 1}. {language === 'hi' ? category.titleHi : category.titleEn}
                    </div>
                    <div className="text-xs text-[#6E4733] mt-0.5">
                      {language === 'hi' ? category.subtitleHi : category.subtitleEn}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-xs font-bold text-[#7C4D35]">({count})</span>
                    <ChevronRight className="w-4 h-4 text-[#5E141D]" />
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        <div className="lg:col-span-8 bg-white rounded-xl border border-amber-900/20 overflow-hidden shadow-sm">
          <div className="bg-amber-50 border-b border-amber-900/15 px-5 py-3.5 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#2C1810]">
                {searchQuery.trim()
                  ? language === 'hi'
                    ? `खोज परिणाम: "${searchQuery.trim()}"`
                    : `Search Results: "${searchQuery.trim()}"`
                  : language === 'hi'
                  ? activeCategory.titleHi
                  : activeCategory.titleEn}
              </h2>
              <p className="text-xs text-[#6E4733] mt-0.5">
                {searchQuery.trim()
                  ? language === 'hi'
                    ? 'किसी भी पूजा के नाम पर क्लिक करके उसका विवरण पेज देखें।'
                    : 'Click any puja title to view its full details page.'
                  : language === 'hi'
                  ? activeCategory.subtitleHi
                  : activeCategory.subtitleEn}
              </p>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded bg-amber-200/70 text-[#5E141D]">
              {filteredPujas.length} {language === 'hi' ? 'सेवाएँ' : 'Services'}
            </span>
          </div>

          {filteredPujas.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#5C3A28]">
              {language === 'hi'
                ? 'इस खोज से मेल खाने वाली कोई पूजा नहीं मिली।'
                : 'No matching puja found for your search.'}
            </div>
          ) : (
            <ul className="divide-y divide-amber-900/10">
              {filteredPujas.map((puja, idx) => {
                const name = language === 'hi' ? puja.nameHi : puja.nameEn;
                const duration = language === 'hi' ? puja.durationHi : puja.durationEn;

                return (
                  <li
                    key={puja.id}
                    className="px-5 py-3.5 hover:bg-amber-50/50 transition-colors flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="text-sm font-bold text-[#7C4D35] mt-0.5">
                        {idx + 1}.
                      </span>
                      <div>
                        <button
                          type="button"
                          onClick={() => onOpenPujaDetail(puja.id)}
                          className="text-left font-bold text-base text-[#1D4ED8] hover:text-[#5E141D] hover:underline underline-offset-4 cursor-pointer"
                        >
                          {name}
                        </button>
                        <div className="text-xs text-[#6E4733] mt-0.5">
                          {language === 'hi' ? 'अवधि: ' : 'Duration: '}
                          <span className="font-semibold text-[#2C1810]">{duration}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onBookPuja(puja.id)}
                      className="self-start sm:self-center inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold bg-[#5E141D] hover:bg-[#3F0B12] text-amber-50 px-3.5 py-2 rounded-lg transition-colors cursor-pointer shrink-0"
                    >
                      <CalendarCheck className="w-4 h-4 text-amber-300" />
                      <span>{language === 'hi' ? 'पूजा बुक करें' : 'Book Puja'}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};