import React from 'react';
import { Language } from '../data/translations.ts';
import { KASHI_PUJA_BY_ID, KASHI_PUJA_CATEGORIES } from '../data/kashiPujas.ts';
import { ArrowLeft, CalendarCheck, Clock, Sparkles, CheckCircle2 } from 'lucide-react';

interface PujaDetailPageProps {
  pujaId: string;
  language: Language;
  onBack: () => void;
  onBookPuja: (pujaId: string) => void;
}

export const PujaDetailPage: React.FC<PujaDetailPageProps> = ({
  pujaId,
  language,
  onBack,
  onBookPuja,
}) => {
  const puja = KASHI_PUJA_BY_ID[pujaId];

  if (!puja) {
    return (
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl border border-amber-900/15 p-8 text-center shadow-sm">
          <h1 className="text-2xl font-bold text-[#2C1810] mb-2">
            {language === 'hi' ? 'पूजा विवरण उपलब्ध नहीं है' : 'Puja details not found'}
          </h1>
          <p className="text-sm text-[#5C3A28] mb-6">
            {language === 'hi'
              ? 'कृपया वापस पूजा सूची पर जाएं और किसी पूजा को चुनें।'
              : 'Please return to the puja list and choose a ritual.'}
          </p>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 bg-[#5E141D] hover:bg-[#3F0B12] text-amber-50 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{language === 'hi' ? 'वापस पूजा सूची पर जाएं' : 'Back to Puja List'}</span>
          </button>
        </div>
      </section>
    );
  }

  const categoryObj = KASHI_PUJA_CATEGORIES.find((c) => c.key === puja.categoryKey);
  const categoryLabel = categoryObj
    ? language === 'hi'
      ? categoryObj.titleHi
      : categoryObj.titleEn
    : '';
  const title = language === 'hi' ? puja.nameHi : puja.nameEn;
  const summary = language === 'hi' ? puja.summaryHi : puja.summaryEn;
  const details = language === 'hi' ? puja.detailsHi : puja.detailsEn;
  const duration = language === 'hi' ? puja.durationHi : puja.durationEn;
  const benefits = language === 'hi' ? puja.benefitsHi : puja.benefitsEn;

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#5E141D] hover:text-[#3F0B12] bg-amber-100/70 hover:bg-amber-100 px-4 py-2 rounded-xl mb-6 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{language === 'hi' ? 'वापस पूजा सूची पर जाएं' : 'Back to Puja List'}</span>
      </button>

      <article className="bg-white rounded-3xl border border-amber-900/15 shadow-sm overflow-hidden">
        <div className="p-6 sm:p-10 border-b border-amber-900/10 bg-[#FFFDF9]">
          {categoryLabel && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] bg-amber-100 px-3 py-1 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              {categoryLabel}
            </span>
          )}

          <h1 className="text-2xl sm:text-4xl font-bold text-[#2C1810]">{title}</h1>
          <p className="text-sm sm:text-base text-[#5C3A28] mt-3 leading-relaxed">{summary}</p>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#4A2E1B]">
            <div className="inline-flex items-center gap-2 bg-amber-50 border border-amber-900/10 px-3.5 py-2 rounded-xl">
              <Clock className="w-4 h-4 text-[#B45309]" />
              <span>
                {language === 'hi' ? 'अनुमानित समय: ' : 'Estimated Duration: '}
                <strong className="font-semibold text-[#2C1810]">{duration}</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-10 space-y-8">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#2C1810] mb-2.5">
              {language === 'hi' ? 'अनुष्ठान का विवरण' : 'About This Ritual'}
            </h2>
            <p className="text-sm sm:text-base text-[#4A2E1B] leading-relaxed">{details}</p>
          </div>

          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#2C1810] mb-3">
              {language === 'hi' ? 'प्रमुख लाभ एवं संकल्प' : 'Key Benefits & Sankalp'}
            </h2>
            <ul className="space-y-2.5">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-2.5 text-sm sm:text-base text-[#4A2E1B]">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-6 border-t border-amber-900/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-amber-900/20 text-[#2C1810] hover:bg-amber-50 text-sm font-semibold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{language === 'hi' ? 'अन्य पूजाएँ देखें' : 'Browse More Pujas'}</span>
            </button>

            <button
              type="button"
              onClick={() => onBookPuja(puja.id)}
              className="inline-flex items-center justify-center gap-2 bg-[#5E141D] hover:bg-[#3F0B12] text-amber-50 px-6 py-3 rounded-xl text-sm sm:text-base font-bold shadow-md transition-colors cursor-pointer"
            >
              <CalendarCheck className="w-5 h-5 text-amber-300" />
              <span>{language === 'hi' ? 'पूजा बुक करें' : 'Book This Puja'}</span>
            </button>
          </div>
        </div>
      </article>
    </section>
  );
};