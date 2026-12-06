import React from 'react';
import { Language } from '../data/translations.ts';
import { ArrowLeft, CalendarCheck, Clock, Sparkles, CheckCircle2 } from 'lucide-react';

interface PujaDetailItem {
  id: string;
  categoryNameHi: string;
  categoryNameEn: string;
  nameHi: string;
  nameEn: string;
  summaryHi: string;
  summaryEn: string;
  detailsHi: string;
  detailsEn: string;
  durationHi: string;
  durationEn: string;
  benefitsHi: string[];
  benefitsEn: string[];
}

const PUJA_DETAILS: Record<string, PujaDetailItem> = {
  rudrabhishek: {
    id: 'rudrabhishek',
    categoryNameHi: 'रुद्र एवं शिव अनुष्ठान',
    categoryNameEn: 'Rudra & Shiva Rituals',
    nameHi: 'रुद्राभिषेक पूजन',
    nameEn: 'Rudrabhishek Puja',
    summaryHi: 'भगवान शिव के रुद्र स्वरूप का वैदिक मंत्रों से अभिषेक, सुख-शांति और आरोग्य हेतु।',
    summaryEn: 'Vedic abhishekam of Lord Shiva’s Rudra form for peace, harmony, and well-being.',
    detailsHi:
      'रुद्राभिषेक में शुक्ल यजुर्वेद के रुद्राष्टाध्यायी मंत्रों के साथ भगवान शिव का जल, दूध, दही, घी, मधु, शर्करा और पंचामृत आदि पवित्र द्रव्यों से अभिषेक किया जाता है। यह अनुष्ठान परिवार में शांति, सकारात्मक ऊर्जा और शुभ संकल्पों की सिद्धि के लिए किया जाता है।',
    detailsEn:
      'During Rudrabhishek, Lord Shiva is worshipped with sacred liquids such as holy water, milk, curd, ghee, honey, sugar, and panchamrit accompanied by Vedic Rudri chants. It is performed to bring harmony, positive energy, and auspicious fulfillment.',
    durationHi: '2–3 घंटे',
    durationEn: '2–3 hrs',
    benefitsHi: [
      'घर और परिवार में शांति एवं सकारात्मक वातावरण',
      'स्वास्थ्य और मानसिक संतुलन के लिए शुभ संकल्प',
      'वातावरण की नकारात्मक बाधाओं को शांत करने में सहायक',
    ],
    benefitsEn: [
      'Peace and harmonious atmosphere in the home',
      'Auspicious sankalp for health and mental clarity',
      'Helps pacify unsettling energies and obstacles',
    ],
  },
  'mahamrityunjaya-jaap': {
    id: 'mahamrityunjaya-jaap',
    categoryNameHi: 'रुद्र एवं शिव अनुष्ठान',
    categoryNameEn: 'Rudra & Shiva Rituals',
    nameHi: 'महामृत्युंजय मंत्र जाप',
    nameEn: 'Mahamrityunjaya Mantra Jaap',
    summaryHi: 'स्वास्थ्य रक्षा, भय मुक्ति और दीर्घायु के संकल्प के साथ विशेष जाप अनुष्ठान।',
    summaryEn: 'Focused mantra recitation for health protection, fearlessness, and longevity.',
    detailsHi:
      'महामृत्युंजय मंत्र का विधिवत जाप संकल्प के अनुसार निर्धारित संख्या में किया जाता है। यह विशेष रूप से रोग निवारण, भय मुक्ति, दीर्घायु और कठिन समय में आत्मबल प्रदान करने के लिए किया जाता है।',
    detailsEn:
      'Mahamrityunjaya mantra is chanted in a prescribed count according to the devotee’s sankalp. It is traditionally sought for health recovery, freedom from fear, longevity, and inner strength.',
    durationHi: '1–3 दिन (संकल्पानुसार)',
    durationEn: '1–3 days (as per sankalp)',
    benefitsHi: [
      'स्वास्थ्य लाभ और रोग शांति का संकल्प',
      'भय, चिंता और मानसिक तनाव से राहत',
      'आत्मबल और संकल्प शक्ति में वृद्धि',
    ],
    benefitsEn: [
      'Sankalp for recovery and well-being',
      'Relief from fear, worry, and mental strain',
      'Strengthens inner resolve and resilience',
    ],
  },
  'navagraha-shanti': {
    id: 'navagraha-shanti',
    categoryNameHi: 'नवग्रह एवं दोष निवारण',
    categoryNameEn: 'Navagraha & Dosha Shanti',
    nameHi: 'नवग्रह शांति हवन',
    nameEn: 'Navagraha Shanti Havan',
    summaryHi: 'नौ ग्रहों की अनुकूलता, कार्यसिद्धि और ग्रह पीड़ा शांति के लिए वैदिक हवन।',
    summaryEn: 'Vedic havan to harmonize the nine planets and ease planetary afflictions.',
    detailsHi:
      'नवग्रह शांति हवन में सूर्य से केतु तक सभी नौ ग्रहों का आह्वान, पूजन और संबंधित समिधाओं व मंत्रों से हवन किया जाता है। इसका उद्देश्य जीवन के विभिन्न क्षेत्रों में संतुलन और शुभ परिणाम प्राप्त करना है।',
    detailsEn:
      'Navagraha Shanti Havan invokes and worships all nine grahas from Surya to Ketu with dedicated mantras and offerings. It aims to bring balance and favorable alignment across life areas.',
    durationHi: '2–3 घंटे',
    durationEn: '2–3 hrs',
    benefitsHi: [
      'नवग्रहों की शुभता और संतुलन का संकल्प',
      'कार्यक्षेत्र व निर्णय क्षमता में स्पष्टता',
      'ग्रह जनित बाधाओं की शांति',
    ],
    benefitsEn: [
      'Harmonizes planetary influences through sankalp',
      'Supports clarity and steadiness in work and decisions',
      'Pacifies planetary hurdles',
    ],
  },
  'kaal-sarp-shanti': {
    id: 'kaal-sarp-shanti',
    categoryNameHi: 'नवग्रह एवं दोष निवारण',
    categoryNameEn: 'Navagraha & Dosha Shanti',
    nameHi: 'कालसर्प दोष निवारण पूजा',
    nameEn: 'Kaal Sarp Dosha Nivaran',
    summaryHi: 'जन्म कुंडली के कालसर्प योग की शांति के लिए शास्त्रोक्त विधि से पूजन।',
    summaryEn: 'Scriptural ritual performed for pacifying Kaal Sarp yoga in the birth chart.',
    detailsHi:
      'जन्म कुंडली में राहु-केतु के मध्य सभी ग्रहों की स्थिति होने पर कालसर्प योग देखा जाता है। इस पूजन में नाग देवता, राहु-केतु और शिव पूजन के साथ शांति अनुष्ठान संपन्न कराया जाता है।',
    detailsEn:
      'Performed when all planets lie between Rahu and Ketu in a birth chart, this ritual includes worship of Naga deities, Rahu-Ketu, and Lord Shiva according to tradition.',
    durationHi: '2.5 घंटे',
    durationEn: '2.5 hrs',
    benefitsHi: [
      'कुंडली के कालसर्प योग की शांति का अनुष्ठान',
      'रुके हुए कार्यों में स्थिरता और प्रगति का संकल्प',
      'मानसिक शांति और शुभ फल की कामना',
    ],
    benefitsEn: [
      'Ritual pacification for Kaal Sarp yoga',
      'Supports steadiness and forward momentum',
      'Promotes calm and auspicious outcomes',
    ],
  },
  'griha-pravesh': {
    id: 'griha-pravesh',
    categoryNameHi: 'गृह, वास्तु एवं मांगलिक',
    categoryNameEn: 'Griha, Vastu & Mangalik',
    nameHi: 'गृह प्रवेश एवं वास्तु शांति',
    nameEn: 'Griha Pravesh & Vastu Shanti',
    summaryHi: 'नए निवास में प्रवेश से पूर्व वास्तु पुरुष, गणेश व कलश पूजन सहित शुभ अनुष्ठान।',
    summaryEn: 'Auspicious ceremony with Vastu, Ganesha, and Kalash puja before moving into a new home.',
    detailsHi:
      'नए घर या भवन में प्रवेश करते समय गणेश पूजन, कलश स्थापना, वास्तु मंडल पूजन और हवन के माध्यम से स्थान को पवित्र व मंगलमय बनाया जाता है ताकि निवास सुखद व समृद्ध रहे।',
    detailsEn:
      'Before settling into a new home or property, Ganesha puja, Kalash sthapana, Vastu mandala worship, and havan sanctify the space for peaceful and prosperous living.',
    durationHi: '2–3 घंटे',
    durationEn: '2–3 hrs',
    benefitsHi: [
      'नए घर में शुभ व शांत ऊर्जा का स्वागत',
      'वास्तु दोष शांति व स्थान शुद्धि',
      'परिवार के साथ सुखमय शुरुआत',
    ],
    benefitsEn: [
      'Welcomes auspicious, peaceful energy into a new home',
      'Addresses Vastu balance and spatial sanctity',
      'Marks a blessed beginning for the household',
    ],
  },
  'satyanarayan-katha': {
    id: 'satyanarayan-katha',
    categoryNameHi: 'गृह, वास्तु एवं मांगलिक',
    categoryNameEn: 'Griha, Vastu & Mangalik',
    nameHi: 'सत्यनारायण कथा एवं पूजन',
    nameEn: 'Satyanarayan Katha & Puja',
    summaryHi: 'पारिवारिक समृद्धि, कृतज्ञता और मांगलिक अवसरों पर संपूर्ण कथा व पूजन।',
    summaryEn: 'Complete katha and puja for family prosperity, gratitude, and auspicious milestones.',
    detailsHi:
      'भगवान सत्यनारायण के पूजन और कथा श्रवण का आयोजन जन्मदिन, विवाह वर्षगांठ, नए अवसर या कृतज्ञता व्यक्त करने के लिए किया जाता है। इसमें पूजन, कथा पाठ, आरती और प्रसाद वितरण शामिल होता है।',
    detailsEn:
      'Performed to express gratitude or mark birthdays, anniversaries, and new milestones, this ritual includes worship of Lord Satyanarayan, sacred narration, aarti, and prasad.',
    durationHi: '2 घंटे',
    durationEn: '2 hrs',
    benefitsHi: [
      'परिवार में एकता, कृतज्ञता व सौहार्द',
      'शुभ अवसरों का शास्त्रोक्त सम्मान',
      'सकारात्मक व भक्तिमय वातावरण',
    ],
    benefitsEn: [
      'Fosters gratitude, unity, and harmony in the family',
      'Honors special milestones with traditional devotion',
      'Creates an uplifting spiritual atmosphere',
    ],
  },
  'sundarkand-path': {
    id: 'sundarkand-path',
    categoryNameHi: 'विशेष संकल्प एवं पाठ',
    categoryNameEn: 'Special Sankalp & Path',
    nameHi: 'सुंदरकांड पाठ एवं हनुमत पूजन',
    nameEn: 'Sundarkand Path & Hanuman Puja',
    summaryHi: 'आत्मबल, संकट निवारण और सकारात्मक ऊर्जा के लिए सामूहिक या व्यक्तिगत पाठ।',
    summaryEn: 'Recitation of Sundarkand with Hanuman puja for inner strength and protection.',
    detailsHi:
      'श्रीरामचरितमानस के सुंदरकांड के पाठ के साथ भगवान हनुमान का पूजन साहस, धैर्य, भक्ति और कठिन परिस्थितियों में आत्मविश्वास बनाए रखने के लिए अत्यंत लोकप्रिय अनुष्ठान है।',
    detailsEn:
      'Combining recitation of Sundarkand from Ramcharitmanas with Hanuman worship, this tradition inspires courage, patience, and steadiness during challenging times.',
    durationHi: '2 घंटे',
    durationEn: '2 hrs',
    benefitsHi: [
      'आत्मविश्वास, धैर्य और साहस में वृद्धि',
      'संकट व बाधाओं से लड़ने का संबल',
      'घर में भक्ति व उत्साह का संचार',
    ],
    benefitsEn: [
      'Builds confidence, patience, and courage',
      'Offers spiritual strength through difficult phases',
      'Brings devotion and upliftment to the gathering',
    ],
  },
  'durga-saptashati-path': {
    id: 'durga-saptashati-path',
    categoryNameHi: 'विशेष संकल्प एवं पाठ',
    categoryNameEn: 'Special Sankalp & Path',
    nameHi: 'दुर्गा सप्तशती पाठ',
    nameEn: 'Durga Saptashati Path',
    summaryHi: 'शक्ति, संरक्षण और शुभ संकल्पों की पूर्ति के लिए सप्तशती का वैदिक पाठ।',
    summaryEn: 'Sacred recitation of Durga Saptashati for protection, strength, and fulfillment.',
    detailsHi:
      'मार्कंडेय पुराण अंतर्गत दुर्गा सप्तशती के अध्यायों का विधिपूर्वक पाठ नवरात्रि या विशेष संकल्प के अवसर पर शक्ति, सुरक्षा और शुभ फलों की प्राप्ति के लिए किया जाता है।',
    detailsEn:
      'Recitation of chapters from Durga Saptashati is performed during Navaratri or special sankalpas to invoke divine grace, protection, and auspicious strength.',
    durationHi: '2.5–3 घंटे',
    durationEn: '2.5–3 hrs',
    benefitsHi: [
      'सुरक्षा, ऊर्जा व संकल्प सिद्धि की कामना',
      'विशेष पर्व या संकल्प के लिए पूर्ण विधि',
      'आध्यात्मिक शांति और शक्ति का अनुभव',
    ],
    benefitsEn: [
      'Invokes grace, protection, and fulfillment of sankalp',
      'Suited for festive periods and dedicated vows',
      'Cultivates inner poise and strength',
    ],
  },
};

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
  const puja = PUJA_DETAILS[pujaId];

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

  const categoryLabel = language === 'hi' ? puja.categoryNameHi : puja.categoryNameEn;
  const title = language === 'hi' ? puja.nameHi : puja.nameEn;
  const summary = language === 'hi' ? puja.summaryHi : puja.summaryEn;
  const details = language === 'hi' ? puja.detailsHi : puja.detailsEn;
  const duration = language === 'hi' ? puja.durationHi : puja.durationEn;
  const benefits = language === 'hi' ? puja.benefitsHi : puja.benefitsEn;

  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      {/* Back Button */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#5E141D] hover:text-[#3F0B12] bg-amber-100/70 hover:bg-amber-100 px-4 py-2 rounded-xl mb-6 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{language === 'hi' ? 'वापस पूजा सूची पर जाएं' : 'Back to Puja List'}</span>
      </button>

      {/* Main Detail Card */}
      <article className="bg-white rounded-3xl border border-amber-900/15 shadow-sm overflow-hidden">
        <div className="p-6 sm:p-10 border-b border-amber-900/10 bg-[#FFFDF9]">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] bg-amber-100 px-3 py-1 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            {categoryLabel}
          </span>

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

          {/* Action Bar */}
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