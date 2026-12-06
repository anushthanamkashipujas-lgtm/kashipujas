import React from 'react';
import { Language } from '../data/translations.ts';
import { KASHI_PUJA_BY_ID, KASHI_PUJA_CATEGORIES } from '../data/kashiPujas.ts';
import {
  ArrowLeft,
  CalendarCheck,
  Clock,
  Sparkles,
  CheckCircle2,
  Youtube,
  Instagram,
  PackageCheck,
  Video,
} from 'lucide-react';

interface PujaDetailPageProps {
  pujaId: string;
  language: Language;
  onBack: () => void;
  onBookPuja: (pujaId: string) => void;
}

const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@Sanskritsahityajankari';
const INSTAGRAM_PROFILE_URL = 'https://www.instagram.com/kashipujas.pages.dev/';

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
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#5E141D] bg-amber-200/70 px-2.5 py-1 rounded-full">
              About
            </span>
            {categoryLabel && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] bg-amber-100 px-3 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5" />
                {categoryLabel}
              </span>
            )}
          </div>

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
          {/* About & Spiritual Significance */}
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#2C1810] mb-2.5">
              {language === 'hi'
                ? 'पूजा के बारे में एवं काशी का दिव्य महत्व'
                : 'About This Puja & Sacred Significance'}
            </h2>
            <p className="text-sm sm:text-base text-[#4A2E1B] leading-relaxed">
              {details}{' '}
              {language === 'hi'
                ? 'काशी की पावन भूमि पर विधिवत संकल्प और मंत्रोच्चार से किया जाने वाला यह अनुष्ठान जीवन में सकारात्मक ऊर्जा, असीम शुभता और मानसिक शांति का संचार करता है।'
                : 'Performed in sacred Kashi with proper sankalp and Vedic chanting, this ritual is cherished for bringing uplifting energy, auspiciousness, and peace of mind.'}
            </p>
          </div>

          {/* Benefits */}
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#2C1810] mb-3">
              {language === 'hi'
                ? 'यह पूजा करने से प्राप्त होने वाले विशेष लाभ'
                : 'Key Benefits & Blessings'}
            </h2>
            <ul className="space-y-2.5">
              {benefits.map((benefit, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-[#4A2E1B]"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
              <li className="flex items-start gap-2.5 text-sm sm:text-base text-[#4A2E1B]">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  {language === 'hi'
                    ? 'परिवार की सुख-समृद्धि, कार्यों की बाधा शांति और आध्यात्मिक संतोष की अनुभूति'
                    : 'Harmony in the household, steady progress, and spiritual upliftment'}
                </span>
              </li>
            </ul>
          </div>

          {/* Live YouTube Link & India Prasad Courier Services */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="rounded-2xl border border-amber-900/15 bg-amber-50/60 p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#5E141D] font-bold text-base">
                <Video className="w-5 h-5 text-[#D96800]" />
                <span>
                  {language === 'hi'
                    ? 'पूजा का लाइव YouTube लिंक'
                    : 'Live YouTube Link for Your Puja'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#4A2E1B] leading-relaxed">
                {language === 'hi'
                  ? 'यदि आप यह पूजा बुक करते हैं, तो आपको इसका लाइव YouTube लिंक मिलेगा जिससे आप घर बैठे पूरी पूजा को शुरू से अंत तक देख सकते हैं।'
                  : 'When you book this puja, you receive a live YouTube link so you can watch the complete ritual from start to finish.'}
              </p>
            </div>

            <div className="rounded-2xl border border-amber-900/15 bg-amber-50/60 p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#5E141D] font-bold text-base">
                <PackageCheck className="w-5 h-5 text-emerald-700" />
                <span>
                  {language === 'hi'
                    ? 'भारत में प्रसाद कोरियर सेवा'
                    : 'Prasad Courier Service in India'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#4A2E1B] leading-relaxed">
                {language === 'hi'
                  ? 'यदि आप भारत से हैं, तो पूजा संपन्न होने के बाद पवित्र प्रसाद एवं अभिमंत्रित सामग्री कोरियर द्वारा आपके पते पर भेजने की व्यवस्था उपलब्ध है।'
                  : 'If you are located in India, arrangement is available to courier sacred prasad and blessed items after the puja.'}
              </p>
            </div>
          </div>

          {/* Official YouTube & Instagram Links */}
          <div className="rounded-2xl border border-[#E8DFD0] bg-[#FFFDF9] p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-[#2C1810]">
                {language === 'hi'
                  ? 'हमारे आधिकारिक YouTube और Instagram चैनल'
                  : 'Our Official YouTube & Instagram'}
              </h3>
              <p className="text-xs text-[#6E4733] mt-0.5">
                {language === 'hi'
                  ? 'वैदिक जानकारी, काशी झलकियों व अपडेट्स के लिए जुड़ें:'
                  : 'Connect for Vedic updates, Kashi highlights, and rituals:'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <Youtube className="w-4 h-4" />
                <span>YouTube</span>
              </a>

              <a
                href={INSTAGRAM_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Bottom Actions: Book Now */}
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
              <span>Book Now</span>
            </button>
          </div>
        </div>
      </article>
    </section>
  );
};