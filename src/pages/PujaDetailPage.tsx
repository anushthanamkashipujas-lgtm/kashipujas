import React from 'react';
import { Language } from '../data/translations.ts';
import {
  KASHI_PUJA_BY_ID,
  KASHI_PUJA_CATEGORIES,
  KashiPuja,
} from '../data/kashiPujas.ts';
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
  Flame,
  ShieldCheck,
  MapPin,
} from 'lucide-react';

interface PujaDetailPageProps {
  pujaId: string;
  language: Language;
  onBack: () => void;
  onBookPuja: (pujaId: string) => void;
}

const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@Sanskritsahityajankari';
const INSTAGRAM_PROFILE_URL = 'https://www.instagram.com/kashipujas.pages.dev/';

const CATEGORY_VISUALS: Record<
  KashiPuja['categoryKey'],
  {
    heroImg: string;
    galleryImgs: { url: string; captionHi: string; captionEn: string }[];
    mantraHi: string;
    mantraEn: string;
    gradientClass: string;
  }
> = {
  'rudra-shiva': {
    heroImg:
      'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1400&q=80',
    galleryImgs: [
      {
        url: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=700&q=80',
        captionHi: 'पावन काशी गंगा घाट एवं शिव आराधना',
        captionEn: 'Sacred Kashi Ganga Ghats & Shiva Devotion',
      },
      {
        url: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=700&q=80',
        captionHi: 'वैदिक मंत्रोच्चार, रुद्राभिषेक एवं दीप अर्चन',
        captionEn: 'Vedic Chanting, Rudrabhishek & Lamp Offering',
      },
      {
        url: 'https://images.unsplash.com/photo-1545126178-862cdb469409?auto=format&fit=crop&w=700&q=80',
        captionHi: 'यजमान के नाम-गोत्र से शास्त्रोक्त संकल्प',
        captionEn: 'Traditional Sankalp in Devotee Name & Gotra',
      },
    ],
    mantraHi: 'ॐ नमः शिवाय · हर हर महादेव शम्भो काशी विश्वनाथ गंगे',
    mantraEn: 'Om Namah Shivaya · Har Har Mahadev Shambho Kashi Vishwanath Gange',
    gradientClass: 'from-[#5E141D] via-[#8B2500] to-[#D96800]',
  },
  'tirtha-dosha': {
    heroImg:
      'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1400&q=80',
    galleryImgs: [
      {
        url: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=700&q=80',
        captionHi: 'काशी तीर्थ में पितृ तर्पण एवं श्राद्ध विधि',
        captionEn: 'Ancestral Tarpan & Shraddha Rituals in Kashi',
      },
      {
        url: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=700&q=80',
        captionHi: 'नवग्रह एवं दोष शांति वैदिक हवन',
        captionEn: 'Navagraha & Dosha Shanti Vedic Havan',
      },
      {
        url: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=700&q=80',
        captionHi: 'गंगा तट पर पितृ आशीर्वाद व शांति संकल्प',
        captionEn: 'Peace & Lineage Blessings Along the Ganga',
      },
    ],
    mantraHi: 'ॐ पितृ देवताभ्यो नमः · सर्व ग्रह शांतिर्भवतु',
    mantraEn: 'Om Pitru Devatabhyo Namah · Sarva Graha Shantirbhavatu',
    gradientClass: 'from-[#4A1219] via-[#7A2E0B] to-[#C85A00]',
  },
  'devi-shakti': {
    heroImg:
      'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=1400&q=80',
    galleryImgs: [
      {
        url: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=700&q=80',
        captionHi: 'काशी शक्तिपीठ एवं देवी आराधना',
        captionEn: 'Kashi Shaktipeeth & Devi Worship',
      },
      {
        url: 'https://images.unsplash.com/photo-1545126178-862cdb469409?auto=format&fit=crop&w=700&q=80',
        captionHi: 'सप्तशती पाठ, भैरव व हनुमत पूजन',
        captionEn: 'Saptashati Recitation, Bhairav & Hanuman Puja',
      },
      {
        url: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=700&q=80',
        captionHi: 'श्रद्धा, शक्ति व समृद्धि का दिव्य संकल्प',
        captionEn: 'Sacred Sankalp for Protection & Prosperity',
      },
    ],
    mantraHi: 'सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके · जय माँ अन्नपूर्णा',
    mantraEn: 'Sarva Mangala Mangalye Shive Sarvartha Sadhike · Jai Maa Annapurna',
    gradientClass: 'from-[#6B1020] via-[#9C2B10] to-[#E06D06]',
  },
  'griha-online': {
    heroImg:
      'https://images.unsplash.com/photo-1545126178-862cdb469409?auto=format&fit=crop&w=1400&q=80',
    galleryImgs: [
      {
        url: 'https://images.unsplash.com/photo-1545126178-862cdb469409?auto=format&fit=crop&w=700&q=80',
        captionHi: 'गृह प्रवेश, वास्तु शांति एवं वैदिक संस्कार',
        captionEn: 'Griha Pravesh, Vastu Shanti & Vedic Sanskars',
      },
      {
        url: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=700&q=80',
        captionHi: 'काशी गंगा संकल्प व लाइव ऑनलाइन दर्शन',
        captionEn: 'Kashi Ganga Sankalp & Live Online Darshan',
      },
      {
        url: 'https://images.unsplash.com/photo-1609766857041-ed402ea8069a?auto=format&fit=crop&w=700&q=80',
        captionHi: 'संपूर्ण परिवार के कल्याण हेतु शुभ अनुष्ठान',
        captionEn: 'Auspicious Rituals for Family Well-Being',
      },
    ],
    mantraHi: 'स्वस्ति न इन्द्रो वृद्धश्रवाः · शुभं भवतु सर्वदा',
    mantraEn: 'Swasti Na Indro Vriddhashravah · Shubham Bhavatu Sarvada',
    gradientClass: 'from-[#5E141D] via-[#8A3408] to-[#D97706]',
  },
};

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
            {language === 'hi'
              ? 'पूजा विवरण उपलब्ध नहीं है'
              : 'Puja details not found'}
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
            <span>
              {language === 'hi'
                ? 'वापस पूजा सूची पर जाएं'
                : 'Back to Puja List'}
            </span>
          </button>
        </div>
      </section>
    );
  }

  const categoryObj = KASHI_PUJA_CATEGORIES.find(
    (c) => c.key === puja.categoryKey
  );
  const categoryLabel = categoryObj
    ? language === 'hi'
      ? categoryObj.titleHi
      : categoryObj.titleEn
    : '';
  const visual = CATEGORY_VISUALS[puja.categoryKey];
  const title = language === 'hi' ? puja.nameHi : puja.nameEn;
  const summary = language === 'hi' ? puja.summaryHi : puja.summaryEn;
  const details = language === 'hi' ? puja.detailsHi : puja.detailsEn;
  const duration = language === 'hi' ? puja.durationHi : puja.durationEn;
  const benefits = language === 'hi' ? puja.benefitsHi : puja.benefitsEn;

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-bold text-[#5E141D] hover:text-white bg-amber-100 hover:bg-[#5E141D] px-4 py-2 rounded-xl mb-6 border border-amber-400/50 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>
          {language === 'hi' ? 'वापस सभी पूजाएँ देखें' : 'Back to All Pujas'}
        </span>
      </button>

      <article className="bg-[#FFFDF9] rounded-3xl border-2 border-amber-500/30 shadow-xl overflow-hidden">
        {/* Vibrant Sacred Hero Banner with Background Picture */}
        <div className="relative">
          <img
            src={visual.heroImg}
            alt={title}
            className="w-full h-64 sm:h-80 object-cover"
          />
          <div
            className={`absolute inset-0 bg-gradient-to-r ${visual.gradientClass} opacity-85`}
          />
          <div className="relative z-10 p-6 sm:p-10 text-white -mt-64 sm:-mt-80 min-h-64 sm:min-h-80 flex flex-col justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider bg-amber-400 text-[#3F0B12] px-3 py-1 rounded-full shadow-xs">
                <Sparkles className="w-3.5 h-3.5" />
                {language === 'hi' ? 'काशी वैदिक अनुष्ठान' : 'Kashi Vedic Ritual'}
              </span>
              {categoryLabel && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-black/35 text-amber-100 border border-amber-300/30 px-3 py-1 rounded-full">
                  {categoryLabel}
                </span>
              )}
            </div>

            <div className="my-4">
              <h1 className="font-vedic text-2xl sm:text-4xl lg:text-5xl font-bold text-amber-50 drop-shadow-sm leading-tight">
                {title}
              </h1>
              <p className="text-sm sm:text-lg text-amber-100/95 mt-2.5 max-w-3xl leading-relaxed font-medium">
                {summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
                <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-xs border border-amber-200/30 px-3.5 py-1.5 rounded-xl font-semibold text-amber-100">
                  <Clock className="w-4 h-4 text-amber-300" />
                  {language === 'hi' ? 'अवधि: ' : 'Duration: '}
                  {duration}
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-xs border border-amber-200/30 px-3.5 py-1.5 rounded-xl font-semibold text-amber-100">
                  <MapPin className="w-4 h-4 text-amber-300" />
                  {language === 'hi' ? 'काशी (वाराणसी)' : 'Kashi (Varanasi)'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onBookPuja(puja.id)}
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-[#3F0B12] px-6 py-3 rounded-xl text-sm sm:text-base font-extrabold shadow-lg transition-transform hover:scale-102 cursor-pointer"
              >
                <CalendarCheck className="w-5 h-5" />
                <span>
                  {language === 'hi' ? 'अभी बुक करें (Book Now)' : 'Book Now'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Sacred Mantra Strip */}
        <div className="bg-gradient-to-r from-[#3F0B12] via-[#5E141D] to-[#3F0B12] text-amber-200 px-6 py-3 text-center border-y border-amber-400/30">
          <p className="font-vedic text-sm sm:text-base font-semibold tracking-wide">
            ॥ {language === 'hi' ? visual.mantraHi : visual.mantraEn} ॥
          </p>
        </div>

        <div className="p-6 sm:p-10 space-y-8">
          {/* Highlighted Textbox 1: Spiritual Significance & Why Perform in Kashi */}
          <div className="rounded-2xl bg-gradient-to-br from-amber-50 via-orange-50/70 to-amber-100/60 border-l-4 border-[#D96800] p-6 sm:p-7 shadow-xs">
            <div className="flex items-center gap-2.5 text-[#5E141D] font-vedic text-xl sm:text-2xl font-bold mb-3">
              <Flame className="w-6 h-6 text-[#D96800] shrink-0" />
              <h2>
                {language === 'hi'
                  ? 'इस पावन अनुष्ठान का दिव्य महत्व और प्रभाव'
                  : 'Sacred Significance & Spiritual Impact'}
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#3B1E10] leading-relaxed font-medium">
              {details}{' '}
              {language === 'hi'
                ? 'शास्त्रों में काशी को अविमुक्त क्षेत्र कहा गया है—यहाँ यजमान के नाम, गोत्र और विशेष संकल्प के साथ किया गया वैदिक मंत्रोच्चार जीवन की कठिन बाधाओं को शांत कर सुख, आरोग्य, समृद्धि और मानसिक शांति का मार्ग प्रशस्त करता है।'
                : 'In sacred tradition, Kashi is revered as Avimukta Kshetra—Vedic chanting performed here with your name, gotra, and personal sankalp helps calm obstacles and invites peace, well-being, and auspiciousness.'}
            </p>
          </div>

          {/* 3-Photo Sacred Visual Strip */}
          <div>
            <h3 className="font-vedic text-lg sm:text-xl font-bold text-[#5E141D] mb-3.5 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#D96800]" />
              <span>
                {language === 'hi'
                  ? 'काशी वैदिक अनुष्ठान की पावन झलकियाँ'
                  : 'Glimpses of Kashi Vedic Rituals'}
              </span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {visual.galleryImgs.map((item, idx) => (
                <div
                  key={idx}
                  className="group rounded-2xl overflow-hidden border border-amber-900/15 bg-white shadow-sm"
                >
                  <div className="overflow-hidden h-44">
                    <img
                      src={item.url}
                      alt={language === 'hi' ? item.captionHi : item.captionEn}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3 bg-gradient-to-r from-[#FFF8EB] to-white text-xs sm:text-sm font-semibold text-[#4A2E1B] text-center">
                    {language === 'hi' ? item.captionHi : item.captionEn}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Highlighted Textbox 2: Key Benefits Grid */}
          <div className="rounded-2xl bg-gradient-to-br from-[#FFF9F0] to-[#FEF2E0] border border-amber-500/30 p-6 sm:p-7 shadow-xs">
            <h2 className="font-vedic text-xl sm:text-2xl font-bold text-[#5E141D] mb-4 flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-700 shrink-0" />
              <span>
                {language === 'hi'
                  ? 'यह पूजा कराने से आपको प्राप्त होने वाले प्रमुख लाभ'
                  : 'Key Blessings & Benefits of This Puja'}
              </span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {[
                ...benefits,
                language === 'hi'
                  ? 'परिवार में सकारात्मक ऊर्जा, आपसी सौहार्द एवं सुख-शांति की वृद्धि'
                  : 'Uplifting energy, family harmony, and lasting peace in the home',
                language === 'hi'
                  ? 'काशी के अनुभवी वैदिक आचार्यों द्वारा पूर्ण विधि-विधान से संपन्न अनुष्ठान'
                  : 'Conducted with complete scriptural procedure by experienced Kashi Acharyas',
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 bg-white/90 rounded-xl p-3.5 border border-amber-900/10 shadow-2xs"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-[#2C1810] font-medium">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Highlighted Feature Cards: Live YouTube Link & India Prasad Courier */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-gradient-to-br from-red-50 via-amber-50 to-orange-50 border-2 border-red-500/25 p-6 shadow-sm space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold">
                <Video className="w-4 h-4" />
                <span>
                  {language === 'hi'
                    ? 'LIVE YouTube दर्शन सुविधा'
                    : 'LIVE YouTube Darshan'}
                </span>
              </div>
              <h3 className="font-vedic text-lg sm:text-xl font-bold text-[#5E141D]">
                {language === 'hi'
                  ? 'घर बैठे देखें अपनी पूजा का सीधा प्रसारण'
                  : 'Watch Your Complete Puja Live'}
              </h3>
              <p className="text-xs sm:text-sm text-[#3B1E10] leading-relaxed font-medium">
                {language === 'hi'
                  ? 'जब आप यह पूजा बुक करते हैं, तो आपको एक विशेष Live YouTube लिंक प्रदान किया जाता है, जिससे आप अपने परिवार सहित घर बैठे संपूर्ण संकल्प, मंत्रोच्चार और आरती को लाइव देख सकते हैं।'
                  : 'When you book this puja, you receive a live YouTube link so you and your family can watch the complete sankalp, Vedic chanting, and aarti live from home.'}
              </p>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-emerald-50 via-amber-50 to-yellow-50 border-2 border-emerald-600/25 p-6 shadow-sm space-y-2.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-700 text-white text-xs font-bold">
                <PackageCheck className="w-4 h-4" />
                <span>
                  {language === 'hi'
                    ? 'भारत में प्रसाद कोरियर सेवा'
                    : 'Prasad Courier Across India'}
                </span>
              </div>
              <h3 className="font-vedic text-lg sm:text-xl font-bold text-[#5E141D]">
                {language === 'hi'
                  ? 'काशी का पवित्र प्रसाद आपके घर तक'
                  : 'Sacred Kashi Prasad Delivered to Your Door'}
              </h3>
              <p className="text-xs sm:text-sm text-[#3B1E10] leading-relaxed font-medium">
                {language === 'hi'
                  ? 'यदि आप भारत से हैं, तो पूजा संपन्न होने के पश्चात अभिमंत्रित रक्षासूत्र, भस्म/रोली एवं पावन प्रसाद सुरक्षित रूप से कोरियर द्वारा आपके पते पर भेजने की व्यवस्था उपलब्ध है।'
                  : 'If you are in India, arrangement is available to securely courier blessed rakshasutra, sacred ash/roli, and prasad to your address after completion.'}
              </p>
            </div>
          </div>

          {/* Official YouTube & Instagram Connect Box */}
          <div className="rounded-2xl bg-gradient-to-r from-[#5E141D] via-[#751A25] to-[#5E141D] text-amber-50 p-6 sm:p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-5 shadow-md">
            <div className="space-y-1">
              <div className="text-xs uppercase tracking-wider text-amber-300 font-bold">
                {language === 'hi'
                  ? 'काशी वैदिक परिवार से जुड़ें'
                  : 'Connect With Our Kashi Vedic Community'}
              </div>
              <h3 className="font-vedic text-lg sm:text-xl font-bold text-white">
                {language === 'hi'
                  ? 'हमारे आधिकारिक YouTube और Instagram चैनल पर दर्शन व अपडेट्स देखें'
                  : 'Follow Our Official YouTube & Instagram Channels'}
              </h3>
              <p className="text-xs sm:text-sm text-amber-100/90">
                {language === 'hi'
                  ? 'संस्कृत साहित्य, वैदिक अनुष्ठान झलकियाँ एवं काशी महात्म्य के लिए आज ही जुड़ें।'
                  : 'Explore Sanskrit literature, Vedic ritual highlights, and Kashi updates.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
              >
                <Youtube className="w-5 h-5" />
                <span>YouTube (@Sanskritsahityajankari)</span>
              </a>

              <a
                href={INSTAGRAM_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
              >
                <Instagram className="w-5 h-5" />
                <span>Instagram</span>
              </a>
            </div>
          </div>

          {/* Bottom Highlighted Call-To-Action Box */}
          <div className="rounded-2xl bg-gradient-to-r from-amber-100 via-orange-100 to-amber-100 border-2 border-[#D96800]/40 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="font-vedic text-lg sm:text-xl font-bold text-[#5E141D]">
                {language === 'hi'
                  ? `आज ही "${title}" का शुभ संकल्प लें`
                  : `Book "${title}" Today`}
              </div>
              <p className="text-xs sm:text-sm text-[#4A2E1B] mt-0.5">
                {language === 'hi'
                  ? 'अपना नाम, गोत्र व पसंदीदा तिथि चुनें — आचार्य जी शीघ्र संपर्क करेंगे।'
                  : 'Share your name, gotra, and preferred date — Acharya Ji will connect shortly.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white border border-amber-900/20 text-[#2C1810] hover:bg-amber-50 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{language === 'hi' ? 'अन्य पूजाएँ' : 'More Pujas'}</span>
              </button>

              <button
                type="button"
                onClick={() => onBookPuja(puja.id)}
                className="inline-flex items-center justify-center gap-2 bg-[#D96800] hover:bg-[#B75300] text-white px-7 py-3 rounded-xl text-sm sm:text-base font-extrabold shadow-lg transition-all cursor-pointer"
              >
                <CalendarCheck className="w-5 h-5" />
                <span>Book Now</span>
              </button>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
};