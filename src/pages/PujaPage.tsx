import React, { useMemo, useState } from 'react';
import { Language } from '../data/translations.ts';
import { Sparkles, ArrowRight, BookOpen, CalendarCheck } from 'lucide-react';

interface PujaItem {
  id: string;
  categoryKey: string;
  nameHi: string;
  nameEn: string;
  shortDescHi: string;
  shortDescEn: string;
  durationHi?: string;
  durationEn?: string;
  dakshinaHi?: string;
  dakshinaEn?: string;
}

interface PujaCategory {
  key: string;
  titleHi: string;
  titleEn: string;
  subtitleHi: string;
  subtitleEn: string;
}

const CATEGORIES: PujaCategory[] = [
  {
    key: 'rudra-shiva',
    titleHi: 'रुद्र एवं शिव अनुष्ठान',
    titleEn: 'Rudra & Shiva Rituals',
    subtitleHi: 'शांति, स्वास्थ्य व मंगल के लिए',
    subtitleEn: 'For peace, health & auspiciousness',
  },
  {
    key: 'graha-shanti',
    titleHi: 'नवग्रह एवं दोष निवारण',
    titleEn: 'Navagraha & Dosha Shanti',
    subtitleHi: 'कुंडली संतुलन व बाधा निवारण',
    subtitleEn: 'Horoscope balance & obstacle relief',
  },
  {
    key: 'griha-vastu',
    titleHi: 'गृह, वास्तु एवं मांगलिक',
    titleEn: 'Griha, Vastu & Mangalik',
    subtitleHi: 'नए घर, प्रतिष्ठा व शुभ संस्कार',
    subtitleEn: 'New home, consecration & rites',
  },
  {
    key: 'special-sankalp',
    titleHi: 'विशेष संकल्प एवं पाठ',
    titleEn: 'Special Sankalp & Path',
    subtitleHi: 'दुर्गा, गणेश, लक्ष्मी व विशेष पाठ',
    subtitleEn: 'Devi, Ganesha, Lakshmi & sacred recitations',
  },
];

// यदि आपके प्रोजेक्ट में पहले से पूजा डेटा है, तो आप उसे यहाँ जोड़ सकते हैं।
// फिलहाल 4 श्रेणियों के अनुसार नमूना सूचियाँ दी गई हैं ताकि लेआउट तुरंत काम करे।
const SAMPLE_PUJAS: PujaItem[] = [
  {
    id: 'rudrabhishek',
    categoryKey: 'rudra-shiva',
    nameHi: 'रुद्राभिषेक पूजन',
    nameEn: 'Rudrabhishek Puja',
    shortDescHi: 'भगवान शिव के रुद्र स्वरूप का वैदिक मंत्रों से अभिषेक, सुख-शांति और आरोग्य हेतु।',
    shortDescEn: 'Vedic abhishekam of Lord Shiva’s Rudra form for peace, harmony, and well-being.',
    durationHi: '2–3 घंटे',
    durationEn: '2–3 hrs',
  },
  {
    id: 'mahamrityunjaya-jaap',
    categoryKey: 'rudra-shiva',
    nameHi: 'महामृत्युंजय मंत्र जाप',
    nameEn: 'Mahamrityunjaya Mantra Jaap',
    shortDescHi: 'स्वास्थ्य रक्षा, भय मुक्ति और दीर्घायु के संकल्प के साथ विशेष जाप अनुष्ठान।',
    shortDescEn: 'Focused mantra recitation for health protection, fearlessness, and longevity.',
    durationHi: '1–3 दिन (संकल्पानुसार)',
    durationEn: '1–3 days (as per sankalp)',
  },
  {
    id: 'navagraha-shanti',
    categoryKey: 'graha-shanti',
    nameHi: 'नवग्रह शांति हवन',
    nameEn: 'Navagraha Shanti Havan',
    shortDescHi: 'नौ ग्रहों की अनुकूलता, कार्यसिद्धि और ग्रह पीड़ा शांति के लिए वैदिक हवन।',
    shortDescEn: 'Vedic havan to harmonize the nine planets and ease planetary afflictions.',
    durationHi: '2–3 घंटे',
    durationEn: '2–3 hrs',
  },
  {
    id: 'kaal-sarp-shanti',
    categoryKey: 'graha-shanti',
    nameHi: 'कालसर्प दोष निवारण पूजा',
    nameEn: 'Kaal Sarp Dosha Nivaran',
    shortDescHi: 'जन्म कुंडली के कालसर्प योग की शांति के लिए शास्त्रोक्त विधि से पूजन।',
    shortDescEn: 'Scriptural ritual performed for pacifying Kaal Sarp yoga in the birth chart.',
    durationHi: '2.5 घंटे',
    durationEn: '2.5 hrs',
  },
  {
    id: 'griha-pravesh',
    categoryKey: 'griha-vastu',
    nameHi: 'गृह प्रवेश एवं वास्तु शांति',
    nameEn: 'Griha Pravesh & Vastu Shanti',
    shortDescHi: 'नए निवास में प्रवेश से पूर्व वास्तु पुरुष, गणेश व कलश पूजन सहित शुभ अनुष्ठान।',
    shortDescEn: 'Auspicious ceremony with Vastu, Ganesha, and Kalash puja before moving into a new home.',
    durationHi: '2–3 घंटे',
    durationEn: '2–3 hrs',
  },
  {
    id: 'satyanarayan-katha',
    categoryKey: 'griha-vastu',
    nameHi: 'सत्यनारायण कथा एवं पूजन',
    nameEn: 'Satyanarayan Katha & Puja',
    shortDescHi: 'पारिवारिक समृद्धि, कृतज्ञता और मांगलिक अवसरों पर संपूर्ण कथा व पूजन।',
    shortDescEn: 'Complete katha and puja for family prosperity, gratitude, and auspicious milestones.',
    durationHi: '2 घंटे',
    durationEn: '2 hrs',
  },
  {
    id: 'sundarkand-path',
    categoryKey: 'special-sankalp',
    nameHi: 'सुंदरकांड पाठ एवं हनुमत पूजन',
    nameEn: 'Sundarkand Path & Hanuman Puja',
    shortDescHi: 'आत्मबल, संकट निवारण और सकारात्मक ऊर्जा के लिए सामूहिक या व्यक्तिगत पाठ।',
    shortDescEn: 'Recitation of Sundarkand with Hanuman puja for inner strength and protection.',
    durationHi: '2 घंटे',
    durationEn: '2 hrs',
  },
  {
    id: 'durga-saptashati-path',
    categoryKey: 'special-sankalp',
    nameHi: 'दुर्गा सप्तशती पाठ',
    nameEn: 'Durga Saptashati Path',
    shortDescHi: 'शक्ति, संरक्षण और शुभ संकल्पों की पूर्ति के लिए सप्तशती का वैदिक पाठ।',
    shortDescEn: 'Sacred recitation of Durga Saptashati for protection, strength, and fulfillment.',
    durationHi: '2.5–3 घंटे',
    durationEn: '2.5–3 hrs',
  },
];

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
  const [selectedCategory, setSelectedCategory] = useState<string>(CATEGORIES[0].key);

  const activeCategoryObj = useMemo(
    () => CATEGORIES.find((c) => c.key === selectedCategory) || CATEGORIES[0],
    [selectedCategory]
  );

  const filteredPujas = useMemo(
    () => SAMPLE_PUJAS.filter((item) => item.categoryKey === selectedCategory),
    [selectedCategory]
  );

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-8 sm:mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-amber-900/15 pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#B45309] bg-amber-100/70 px-3 py-1 rounded-full mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            {language === 'hi' ? 'वैदिक पूजा एवं अनुष्ठान' : 'Vedic Pujas & Rituals'}
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold text-[#2C1810]">
            {language === 'hi' ? 'पूजा श्रेणियाँ व सूची' : 'Puja Categories & Offerings'}
          </h1>
          <p className="text-sm sm:text-base text-[#5C3A28] mt-1.5">
            {language === 'hi'
              ? 'बाईं ओर से श्रेणी चुनें, दाईं ओर पूजा देखें और किसी भी पूजा के नाम पर क्लिक करके पूरा विवरण पढ़ें।'
              : 'Select a category on the left, browse pujas on the right, and click any puja title to view full details.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenAstrology}
          className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-100 hover:bg-amber-200/80 text-[#5E141D] font-semibold text-sm transition-colors cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#D96800]" />
          <span>
            {language === 'hi' ? 'कौन सी पूजा करें? ज्योतिष से पूछें' : 'Unsure which puja? Ask AI'}
          </span>
        </button>
      </div>

      {/* Left Categories + Right Puja List Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Sidebar: 4 Main Categories */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-amber-900/15 shadow-sm p-3 sm:p-4 lg:sticky lg:top-24">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#7C4D35] px-2 pb-2.5 mb-2 border-b border-amber-900/10">
            {language === 'hi' ? '4 मुख्य श्रेणियाँ' : '4 Main Categories'}
          </h2>

          <div className="flex flex-col gap-2">
            {CATEGORIES.map((category) => {
              const isSelected = category.key === selectedCategory;
              return (
                <button
                  key={category.key}
                  type="button"
                  onClick={() => setSelectedCategory(category.key)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl transition-all flex items-center justify-between gap-3 cursor-pointer border ${
                    isSelected
                      ? 'bg-[#5E141D] text-amber-50 border-[#5E141D] shadow-md'
                      : 'bg-[#FFFDF9] hover:bg-amber-50/90 text-[#2C1810] border-amber-900/10'
                  }`}
                >
                  <div>
                    <div className="font-bold text-sm sm:text-base">
                      {language === 'hi' ? category.titleHi : category.titleEn}
                    </div>
                    <div
                      className={`text-xs mt-0.5 ${
                        isSelected ? 'text-amber-200/90' : 'text-[#6E4733]'
                      }`}
                    >
                      {language === 'hi' ? category.subtitleHi : category.subtitleEn}
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? 'text-amber-300 translate-x-0.5' : 'text-[#8C5A3C]'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Panel: Pujas of Selected Category */}
        <div className="lg:col-span-8">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#2C1810]">
                {language === 'hi' ? activeCategoryObj.titleHi : activeCategoryObj.titleEn}
              </h2>
              <p className="text-xs sm:text-sm text-[#6E4733] mt-0.5">
                {language === 'hi'
                  ? activeCategoryObj.subtitleHi
                  : activeCategoryObj.subtitleEn}
              </p>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-100 text-[#5E141D]">
              {filteredPujas.length}{' '}
              {language === 'hi' ? 'पूजाएँ' : 'Pujas'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {filteredPujas.map((puja) => {
              const title = language === 'hi' ? puja.nameHi : puja.nameEn;
              const desc = language === 'hi' ? puja.shortDescHi : puja.shortDescEn;
              const duration = language === 'hi' ? puja.durationHi : puja.durationEn;

              return (
                <article
                  key={puja.id}
                  className="bg-white rounded-2xl border border-amber-900/15 hover:border-amber-700/40 shadow-sm hover:shadow-md transition-all p-5 flex flex-col justify-between"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => onOpenPujaDetail(puja.id)}
                      className="text-left group cursor-pointer"
                    >
                      <h3 className="text-lg font-bold text-[#2C1810] group-hover:text-[#5E141D] underline-offset-4 group-hover:underline transition-colors">
                        {title}
                      </h3>
                    </button>

                    <p className="text-sm text-[#5C3A28] mt-2 leading-relaxed">
                      {desc}
                    </p>

                    {duration && (
                      <p className="text-xs font-medium text-[#7C4D35] mt-3">
                        {language === 'hi' ? 'अनुमानित समय: ' : 'Estimated duration: '}
                        <span className="font-semibold text-[#2C1810]">{duration}</span>
                      </p>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-amber-900/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenPujaDetail(puja.id)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#5E141D] hover:text-[#3F0B12] px-3 py-2 rounded-lg hover:bg-amber-50 transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-4 h-4" />
                      <span>{language === 'hi' ? 'विवरण देखें' : 'View Details'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onBookPuja(puja.id)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold bg-[#5E141D] hover:bg-[#3F0B12] text-amber-50 px-3.5 py-2 rounded-lg transition-colors cursor-pointer"
                    >
                      <CalendarCheck className="w-4 h-4 text-amber-300" />
                      <span>{language === 'hi' ? 'पूजा बुक करें' : 'Book Puja'}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};