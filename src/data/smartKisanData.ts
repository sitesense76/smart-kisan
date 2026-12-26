export type Language = 'en' | 'hi' | 'mr';

export type ScreenId = 'home' | 'mandi' | 'doctor' | 'guide' | 'profile';

export type GuideTab = 'fertilizer' | 'schemes';

export type CropKey = 'onion' | 'soybean' | 'cotton' | 'wheat';

export type DistrictKey = 'nashik' | 'pune' | 'nagpur';

export type GuideCropKey = 'onion' | 'soybean' | 'sugarcane';

export type SoilKey = 'black' | 'loamy' | 'red';

export type DiagnosisMode = 'blight' | 'healthy' | 'unclear';

export const ASSETS = {
  heroBanner:
    'https://lh3.googleusercontent.com/aida/ALJJyrD3si0gMLBoZKz07EUHD75BP5Iatx4CmHaGWh2ELanlP0nFiv-llVBzm9xUTGebn-lRB2ZNvbdG8AfTdY8KeP5oKYnegrW0W8AZMY7ji50aSB2wqqiLbG3iTc7VaDaZUPF71eSQsOai46PaArsQL4dNENL4LTyanYBMkQM6SCKTXKLUq2cnX_5shS0aCRoIswuwmQJy6XyM1uTkkDetg96tswMqsImS5LjOCwRK1cfhBQx7SkN7wiemWr8EgsSa',
  leafBlight:
    'https://lh3.googleusercontent.com/aida/ALJJyrBN_uEtBxiRV-2GxgH_y_Gxu9fNacJOjCC5ctC6vMNtoM-TjJlyfWxChsqgzMIjRpSSuUMMUdR5fxsdyU9ni8uArj8EFzHDRDCJCVMiSNFi1ORYu2oU5-Hqg2Hqitj8oGma6AY5OJ0Ngay7CubbXmWVrWrCOa4MDqR4Nnay_ZfM4Jatyr3YzMLY2KnTdUgMG4d978Jpbb_egMz0-EnFYEXIxD7SgFd43RnHF0EAf3FoSDQM6VfAwjAEWWJzhio',
  farmerAvatar:
    'https://lh3.googleusercontent.com/aida/ALJJyrCYJEbNHgphu_rZzRyyUn1oDtat4LACV-qtPM5OI4Lll5dkCHDdIAIBuLG2McNtYy-dhATD1szJHrcAqqexOVLmfDNiesweHYvQEhxmqMNZFMRm8tSNiQFfR40f5-Gp588RykExCfSTu2XTFzs07elp334L6cGuvqzzI2IBp6zgq8j_oBykCbTcXLUBohFu7wvr2YEuXAas2OJ1j2Up67XmmEub6-Q47luyqD_LLak11RA0pz2M0Ryl',
} as const;

export interface FarmerProfileData {
  name: string;
  district: string;
  village: string;
  acres: string;
  favoriteCrops: string[];
  favoriteMandis: string[];
}

export const DEFAULT_PROFILE: FarmerProfileData = {
  name: 'Ramesh Patil',
  district: 'Nashik',
  village: 'Niphad',
  acres: '4.5',
  favoriteCrops: ['Red Onion', 'Soybean'],
  favoriteMandis: ['Lasalgaon APMC', 'Pune APMC'],
};

export const AVAILABLE_CROPS = ['Red Onion', 'Soybean', 'Cotton', 'Wheat', 'Sugarcane', 'Grapes'];
export const AVAILABLE_MANDIS = ['Lasalgaon APMC', 'Pune APMC', 'Nashik APMC', 'Pimpalgaon Baswant', 'Nagpur (Hingna)', 'Latur APMC'];
export const PROFILE_DISTRICTS = ['Nashik', 'Pune', 'Ahmednagar', 'Nagpur'];

export interface MandiRow {
  name: string;
  dist: number;
  min: number;
  max: number;
  avg: number;
  transportPerKm: number;
}

export const MANDI_DATA: Record<CropKey, Record<DistrictKey, MandiRow[]>> = {
  onion: {
    nashik: [
      { name: 'Lasalgaon APMC', dist: 18, min: 1950, max: 2780, avg: 2450, transportPerKm: 45 },
      { name: 'Pimpalgaon Baswant', dist: 24, min: 2050, max: 2820, avg: 2520, transportPerKm: 45 },
      { name: 'Pune APMC (Gultekdi)', dist: 165, min: 2300, max: 3050, avg: 2760, transportPerKm: 40 },
    ],
    pune: [
      { name: 'Pune APMC (Gultekdi)', dist: 14, min: 2300, max: 3050, avg: 2760, transportPerKm: 45 },
      { name: 'Manchar APMC', dist: 58, min: 2150, max: 2890, avg: 2580, transportPerKm: 42 },
      { name: 'Lasalgaon APMC', dist: 175, min: 1950, max: 2780, avg: 2450, transportPerKm: 38 },
    ],
    nagpur: [
      { name: 'Nagpur (Kalmana)', dist: 16, min: 2080, max: 2720, avg: 2410, transportPerKm: 45 },
      { name: 'Kamptee APMC', dist: 26, min: 2020, max: 2690, avg: 2380, transportPerKm: 44 },
      { name: 'Amravati APMC', dist: 155, min: 2190, max: 2840, avg: 2540, transportPerKm: 39 },
    ],
  },
  soybean: {
    nashik: [
      { name: 'Nashik APMC', dist: 22, min: 4320, max: 4780, avg: 4560, transportPerKm: 45 },
      { name: 'Latur APMC', dist: 280, min: 4500, max: 4980, avg: 4810, transportPerKm: 38 },
      { name: 'Pune APMC', dist: 165, min: 4350, max: 4890, avg: 4680, transportPerKm: 40 },
    ],
    pune: [
      { name: 'Pune APMC', dist: 14, min: 4350, max: 4890, avg: 4680, transportPerKm: 45 },
      { name: 'Baramati APMC', dist: 98, min: 4420, max: 4920, avg: 4710, transportPerKm: 40 },
      { name: 'Latur APMC', dist: 260, min: 4500, max: 4980, avg: 4810, transportPerKm: 38 },
    ],
    nagpur: [
      { name: 'Nagpur (Hingna)', dist: 20, min: 4400, max: 4870, avg: 4640, transportPerKm: 45 },
      { name: 'Wardha APMC', dist: 76, min: 4460, max: 4910, avg: 4700, transportPerKm: 42 },
      { name: 'Akola APMC', dist: 245, min: 4520, max: 4990, avg: 4820, transportPerKm: 38 },
    ],
  },
  cotton: {
    nashik: [
      { name: 'Jalgaon APMC', dist: 140, min: 6850, max: 7420, avg: 7180, transportPerKm: 42 },
      { name: 'Nagpur (Hingna)', dist: 340, min: 7050, max: 7650, avg: 7390, transportPerKm: 38 },
      { name: 'Akola APMC', dist: 260, min: 6950, max: 7500, avg: 7260, transportPerKm: 40 },
    ],
    pune: [
      { name: 'Ahmednagar APMC', dist: 120, min: 6800, max: 7380, avg: 7120, transportPerKm: 42 },
      { name: 'Jalgaon APMC', dist: 255, min: 6850, max: 7420, avg: 7180, transportPerKm: 38 },
      { name: 'Akola APMC', dist: 360, min: 6950, max: 7500, avg: 7260, transportPerKm: 37 },
    ],
    nagpur: [
      { name: 'Nagpur (Hingna)', dist: 18, min: 7050, max: 7650, avg: 7390, transportPerKm: 45 },
      { name: 'Hinganghat APMC', dist: 74, min: 7080, max: 7710, avg: 7440, transportPerKm: 42 },
      { name: 'Akola APMC', dist: 245, min: 6950, max: 7500, avg: 7260, transportPerKm: 38 },
    ],
  },
  wheat: {
    nashik: [
      { name: 'Niphad APMC', dist: 12, min: 2420, max: 2840, avg: 2640, transportPerKm: 45 },
      { name: 'Nashik APMC', dist: 25, min: 2480, max: 2910, avg: 2710, transportPerKm: 45 },
      { name: 'Pune APMC', dist: 165, min: 2600, max: 3050, avg: 2840, transportPerKm: 40 },
    ],
    pune: [
      { name: 'Pune APMC', dist: 14, min: 2600, max: 3050, avg: 2840, transportPerKm: 45 },
      { name: 'Shirur APMC', dist: 65, min: 2520, max: 2950, avg: 2740, transportPerKm: 42 },
      { name: 'Nashik APMC', dist: 170, min: 2480, max: 2910, avg: 2710, transportPerKm: 38 },
    ],
    nagpur: [
      { name: 'Nagpur (Kalmana)', dist: 16, min: 2500, max: 2920, avg: 2730, transportPerKm: 45 },
      { name: 'Bhandara APMC', dist: 62, min: 2460, max: 2880, avg: 2680, transportPerKm: 42 },
      { name: 'Amravati APMC', dist: 155, min: 2540, max: 2980, avg: 2790, transportPerKm: 39 },
    ],
  },
};

export interface GuideContent {
  npk: string;
  fert: string;
  sowing: string;
  harvest: string;
  stages: string[];
}

export const SOIL_ADJUSTMENTS: Record<SoilKey, Record<Language, string>> = {
  black: {
    en: 'Heavy moisture retention — avoid over-watering and ensure raised beds.',
    hi: 'अधिक नमी धारण क्षमता — अधिक सिंचाई से बचें और मेड़ पर खेती करें।',
    mr: 'ओलावा टिकवून ठेवणारी जमीन — जास्त पाणी टाळा व गादीवाफे वापरा.',
  },
  loamy: {
    en: 'Balanced drainage — ideal for split urea doses and drip fertigation.',
    hi: 'संतुलित जल निकासी — ड्रिप फर्टिगेशन और यूरिया विभाजन के लिए उपयुक्त।',
    mr: 'संतुलित निचरा — ठिबक सिंचन व खत विभाजनासाठी उत्तम जमीन.',
  },
  red: {
    en: 'Add 2 tonnes/acre extra FYM compost and irrigate at shorter intervals.',
    hi: 'प्रति एकड़ 2 टन अतिरिक्त गोबर खाद मिलाएं और कम अंतराल पर सिंचाई करें।',
    mr: 'एकरमागे २ टन अतिरिक्त शेणखत वापरा व कमी अंतराने पाणी द्या.',
  },
};

export const CROP_GUIDES: Record<GuideCropKey, Record<Language, GuideContent>> = {
  onion: {
    en: {
      npk: 'NPK: 40:20:20 kg/acre',
      fert: 'Basal: 1 bag DAP + 15 kg MOP at transplanting. Top dress: 25 kg Urea at 30 & 45 days.',
      sowing: 'Oct – Nov',
      harvest: 'Feb – Mar',
      stages: [
        '1. Transplanting (Day 1–15): Light irrigation every 4–5 days.',
        '2. Vegetative Growth (Day 16–50): Drip/furrow every 7 days; apply 1st Urea dose.',
        '3. Bulb Formation (Day 51–90): Consistent moisture; avoid waterlogging.',
      ],
    },
    hi: {
      npk: 'एनपीके: 40:20:20 किग्रा/एकड़',
      fert: 'रोपाई पर: 1 बोरी डीएपी + 15 किग्रा एमओपी। 30 व 45 दिन पर: 25 किग्रा यूरिया दें।',
      sowing: 'अक्तू – नव',
      harvest: 'फर – मार्च',
      stages: [
        '1. रोपाई (दिन 1–15): हर 4–5 दिन में हल्की सिंचाई करें।',
        '2. वानस्पतिक बढ़वार (दिन 16–50): हर 7 दिन में सिंचाई और पहली यूरिया खुराक।',
        '3. कंद विकास (दिन 51–90): समान नमी रखें; जलभराव से बचाएं।',
      ],
    },
    mr: {
      npk: 'एनपीके: 40:20:20 किलो/एकर',
      fert: 'लागवडीवेळी: १ गोणी डीएपी + १५ किलो एमओपी. ३० व ४५ दिवसांनी २५ किलो युरिया.',
      sowing: 'ऑक्टो – नोव्हें',
      harvest: 'फेब्रु – मार्च',
      stages: [
        '१. लागवड (दिवस १–१५): दर ४–५ दिवसांनी हलके पाणी द्या.',
        '२. वाढीचा टप्पा (दिवस १६–५०): दर ७ दिवसांनी ठिबक/पाट पाणी व पहिला युरिया डोस.',
        '३. कांदा पोसण्याचा टप्पा (दिवस ५१–९०): एकसमान ओलावा ठेवा; पाणी साचू देऊ नका.',
      ],
    },
  },
  soybean: {
    en: {
      npk: 'NPK: 12:30:12 kg/acre',
      fert: 'Basal: 1 bag DAP + 10 kg Sulphur at sowing. Rhizobium seed treatment recommended.',
      sowing: 'Jun – Jul',
      harvest: 'Oct – Nov',
      stages: [
        '1. Germination (Day 1–12): Relies on monsoon moisture; ensure good drainage.',
        '2. Flowering (Day 30–50): Critical irrigation if dry spell exceeds 12 days.',
        '3. Pod Filling (Day 51–80): One protective irrigation boosts grain weight.',
      ],
    },
    hi: {
      npk: 'एनपीके: 12:30:12 किग्रा/एकड़',
      fert: 'बुवाई पर: 1 बोरी डीएपी + 10 किग्रा सल्फर। राइजोबियम बीजोपचार जरूर करें।',
      sowing: 'जून – जुला',
      harvest: 'अक्तू – नव',
      stages: [
        '1. अंकुरण (दिन 1–12): मानसून नमी पर निर्भर; जल निकासी अच्छी रखें।',
        '2. फूल अवस्था (दिन 30–50): 12 दिन सूखा रहे तो हल्की सिंचाई अवश्य करें।',
        '3. दाना भराव (दिन 51–80): एक संरक्षित सिंचाई से दाने का वजन बढ़ता है।',
      ],
    },
    mr: {
      npk: 'एनपीके: 12:30:12 किलो/एकर',
      fert: 'पेरणीवेळी: १ गोणी डीएपी + १० किलो गंधक. रायझोबियम बीजप्रक्रिया फायदेशीर.',
      sowing: 'जून – जुलै',
      harvest: 'ऑक्टो – नोव्हें',
      stages: [
        '१. उगवण (दिवस १–१२): पावसाच्या ओलाव्यावर अवलंबून; पाण्याचा निचरा ठेवा.',
        '२. फुलोरा (दिवस ३०–५०): १२ दिवसांपेक्षा जास्त खंड पडल्यास पाणी द्या.',
        '३. शेंगा भरणे (दिवस ५१–८०): एक संरक्षित पाणी दिल्यास वजन वाढते.',
      ],
    },
  },
  sugarcane: {
    en: {
      npk: 'NPK: 100:45:45 kg/acre',
      fert: 'Split nitrogen in 4 doses (planting, 6 wks, 12 wks, earthing-up) with FYM 8 tonnes/acre.',
      sowing: 'Jan – Feb (Suru)',
      harvest: '12–14 Months',
      stages: [
        '1. Germination (Day 1–35): Light irrigation every 5–6 days.',
        '2. Tillering (Day 36–100): Drip irrigation 2–3 times/week.',
        '3. Grand Growth (Month 4–9): Highest water & nutrient demand.',
      ],
    },
    hi: {
      npk: 'एनपीके: 100:45:45 किग्रा/एकड़',
      fert: 'नाइट्रोजन 4 किश्तों में दें (बुवाई, 6 हफ्ते, 12 हफ्ते, मिट्टी चढ़ाना) साथ में 8 टन गोबर खाद।',
      sowing: 'जन – फर (सुरु)',
      harvest: '12–14 माह',
      stages: [
        '1. अंकुरण (दिन 1–35): हर 5–6 दिन में हल्की सिंचाई।',
        '2. कल्ले फूटना (दिन 36–100): सप्ताह में 2–3 बार ड्रिप सिंचाई।',
        '3. मुख्य बढ़वार (माह 4–9): पानी और पोषक तत्वों की सर्वाधिक मांग।',
      ],
    },
    mr: {
      npk: 'एनपीके: 100:45:45 किलो/एकर',
      fert: 'नत्र ४ हप्त्यांत द्या (लागवड, ६ आठवडे, १२ आठवडे, भरणी) व ८ टन शेणखत/एकर.',
      sowing: 'जाने – फेब्रु (सुरू)',
      harvest: '१२–१४ महिने',
      stages: [
        '१. उगवण (दिवस १–३५): दर ५–६ दिवसांनी हलके पाणी द्या.',
        '२. फुटवा अवस्था (दिवस ३६–१००): आठवड्यातून २–३ वेळा ठिबक सिंचन.',
        '३. जोमदार वाढ (महिना ४–९): पाणी व अन्नद्रव्यांची सर्वाधिक गरज.',
      ],
    },
  },
};

export interface SchemeItem {
  id: string;
  title: string;
  highlight: Record<Language, string>;
  tag: Record<Language, string>;
  tagVariant: 'sunlight' | 'primary';
  eligibility: Record<Language, string>;
  linkLabel: string;
  href: string;
}

export const GOVT_SCHEMES: SchemeItem[] = [
  {
    id: 'pmkisan',
    title: 'PM-KISAN Samman Nidhi',
    highlight: {
      en: '₹6,000 / year in 3 installments',
      hi: '₹6,000 / वर्ष (3 किश्तों में)',
      mr: '₹६,००० / वर्ष (३ हप्त्यांत)',
    },
    tag: { en: 'Central', hi: 'केंद्र सरकार', mr: 'केंद्र शासन' },
    tagVariant: 'sunlight',
    eligibility: {
      en: 'Eligibility: Landholding farmer families with Aadhaar-seeded bank account and completed e-KYC.',
      hi: 'पात्रता: आधार से जुड़े बैंक खाते और पूर्ण ई-केवाईसी वाले भूमिधारक किसान परिवार।',
      mr: 'पात्रता: आधार संलग्न बँक खाते व ई-केवायसी पूर्ण असलेले शेतकरी कुटुंब.',
    },
    linkLabel: 'pmkisan.gov.in',
    href: 'https://pmkisan.gov.in',
  },
  {
    id: 'pmfby',
    title: 'Pradhan Mantri Fasal Bima Yojana',
    highlight: {
      en: 'Crop loss insurance against weather risks',
      hi: 'मौसम जोखिम से फसल नुकसान बीमा',
      mr: 'नैसर्गिक आपत्तीपासून पीक विमा संरक्षण',
    },
    tag: { en: 'Central', hi: 'केंद्र सरकार', mr: 'केंद्र शासन' },
    tagVariant: 'sunlight',
    eligibility: {
      en: 'Eligibility: Loanee & non-loanee farmers growing notified Kharif/Rabi crops (₹1 nominal premium in MH).',
      hi: 'पात्रता: खरीफ/रबी फसलों के ऋणी व गैर-ऋणी किसान (महाराष्ट्र में ₹1 प्रीमियम)।',
      mr: 'पात्रता: अधिसूचित खरीप/रब्बी पिकांसाठी सर्व शेतकरी (महाराष्ट्रात ₹१ विमा हप्ता).',
    },
    linkLabel: 'pmfby.gov.in',
    href: 'https://pmfby.gov.in',
  },
  {
    id: 'kcc',
    title: 'Kisan Credit Card (KCC)',
    highlight: {
      en: 'Crop loans at subsidized 4% interest',
      hi: '4% रियायती ब्याज पर फसल ऋण',
      mr: '४% सवलतीच्या व्याजदराने पीक कर्ज',
    },
    tag: { en: 'Banking', hi: 'बैंकिंग', mr: 'बँकिंग' },
    tagVariant: 'sunlight',
    eligibility: {
      en: 'Eligibility: Farmers, tenant cultivators, and SHGs. Apply via nearest nationalized or cooperative bank.',
      hi: 'पात्रता: किसान, बटाईदार और स्वयं सहायता समूह। नजदीकी राष्ट्रीय या सहकारी बैंक में आवेदन करें।',
      mr: 'पात्रता: शेतकरी, कुळ व बचत गट. जवळच्या राष्ट्रीय किंवा सहकारी बँकेत अर्ज करा.',
    },
    linkLabel: 'myscheme.gov.in',
    href: 'https://www.myscheme.gov.in/schemes/kcc',
  },
  {
    id: 'mahadbt',
    title: 'Maharashtra MahaDBT & Namo Shetkari',
    highlight: {
      en: 'Additional ₹6,000/yr + Drip & Farm Pond subsidy',
      hi: 'अतिरिक्त ₹6,000/वर्ष + ड्रिप व खेत तालाब अनुदान',
      mr: 'अतिरिक्त ₹६,०००/वर्ष + ठिबक व शेततळे अनुदान',
    },
    tag: { en: 'Maharashtra', hi: 'महाराष्ट्र', mr: 'महाराष्ट्र' },
    tagVariant: 'primary',
    eligibility: {
      en: 'Eligibility: Maharashtra farmers with 7/12 extract (Satbara) registered on MahaDBT Farmer Portal.',
      hi: 'पात्रता: 7/12 (सातबारा) धारक महाराष्ट्र के किसान जो महाडीबीटी पोर्टल पर पंजीकृत हों।',
      mr: 'पात्रता: महाडीबीटी पोर्टलवर नोंदणीकृत ७/१२ धारक महाराष्ट्र शेतकरी.',
    },
    linkLabel: 'mahadbt.maharashtra.gov.in',
    href: 'https://mahadbt.maharashtra.gov.in',
  },
];

export interface DiagnosisResult {
  matchBadge: Record<Language, string>;
  title: Record<Language, string>;
  isHealthy: boolean;
  symptoms: Record<Language, string>;
  prevent: Record<Language, string>;
  treatment: Record<Language, string>;
  safety: Record<Language, string>;
}

export const DIAGNOSIS_RESULTS: Record<'blight' | 'healthy', DiagnosisResult> = {
  blight: {
    matchBadge: {
      en: '89% Match • Demo Analysis',
      hi: '89% मिलान • डेमो विश्लेषण',
      mr: '८९% जुळणी • डेमो विश्लेषण',
    },
    title: {
      en: 'Early Blight (Alternaria solani)',
      hi: 'अर्ली ब्लाइट (झुलसा रोग)',
      mr: 'लवकर येणारा करपा (अर्ली ब्लाइट)',
    },
    isHealthy: false,
    symptoms: {
      en: 'Dark brown concentric rings ("target spots") on older lower leaves, surrounded by yellowing tissue.',
      hi: 'निचली पुरानी पत्तियों पर गहरे भूरे गोल धब्बे और किनारे पीले पड़ना।',
      mr: 'खालच्या जुन्या पानांवर गडद तपकिरी गोलाकार ठिपके व सभोवती पिवळसर भाग.',
    },
    prevent: {
      en: 'Remove affected lower leaves, avoid overhead irrigation in the evening, and maintain proper plant spacing.',
      hi: 'प्रभावित निचली पत्तियां हटाएं, शाम को ऊपर से पानी न दें और पौधों में उचित दूरी रखें।',
      mr: 'रोगग्रस्त खालची पाने काढून टाका, संध्याकाळी तुषार सिंचन टाळा आणि योग्य अंतर ठेवा.',
    },
    treatment: {
      en: 'Spray Mancozeb 75% WP (2.5 g/litre water) or Azoxystrobin as advised by your local Krishi Vigyan Kendra (KVK).',
      hi: 'स्थानीय कृषि विज्ञान केंद्र की सलाह अनुसार मैंकोज़ेब 75% WP (2.5 ग्राम/लीटर पानी) का छिड़काव करें।',
      mr: 'कृषी विज्ञान केंद्राच्या सल्ल्याने मॅन्कोझेब ७५% WP (२.५ ग्रॅम/लिटर पाणी) किंवा अ‍ॅझॉक्सिस्ट्रोबिन फवारा.',
    },
    safety: {
      en: 'Safety: Wear gloves & mask. Do not spray against wind. Observe 7-day pre-harvest interval.',
      hi: 'सुरक्षा: दस्ताने व मास्क पहनें। हवा के विपरीत छिड़काव न करें। तुड़ाई से 7 दिन पहले रोकें।',
      mr: 'सुरक्षा: हातमोजे व मास्क वापरा. वाऱ्याच्या उलट दिशेने फवारणी टाळा. काढणीपूर्वी ७ दिवस थांबा.',
    },
  },
  healthy: {
    matchBadge: {
      en: '94% Healthy • Demo Analysis',
      hi: '94% स्वस्थ • डेमो विश्लेषण',
      mr: '९४% निरोगी • डेमो विश्लेषण',
    },
    title: {
      en: 'Healthy Crop Foliage',
      hi: 'स्वस्थ फसल की पत्तियां',
      mr: 'निरोगी पिकाची पाने',
    },
    isHealthy: true,
    symptoms: {
      en: 'Uniform green leaf color with no visible fungal concentric rings, bacterial spots, or pest chewing damage.',
      hi: 'पत्ती का रंग एक समान हरा है; कोई फफूंद धब्बा या कीट क्षति नहीं दिखी।',
      mr: 'पानांचा रंग एकसमान हिरवा असून कोणतेही करपा ठिपके किंवा किडीचा प्रादुर्भाव दिसत नाही.',
    },
    prevent: {
      en: 'Continue morning drip irrigation, regular field scouting every 7 days, and balanced NPK scheduling.',
      hi: 'सुबह की ड्रिप सिंचाई जारी रखें, हर 7 दिन में फसल निरीक्षण करें और संतुलित खाद दें।',
      mr: 'सकाळी ठिबक सिंचन सुरू ठेवा, दर ७ दिवसांनी शेताची पाहणी करा आणि संतुलित खत व्यवस्थापन ठेवा.',
    },
    treatment: {
      en: 'No chemical fungicide needed right now. Optional preventive neem oil spray (3 ml/litre) during humid spells.',
      hi: 'अभी किसी रासायनिक फफूंदनाशक की आवश्यकता नहीं है। नमी में नीम तेल (3 मि.ली./लीटर) का छिड़काव कर सकते हैं।',
      mr: 'सध्या रासायनिक औषधाची गरज नाही. दमट हवामानात प्रतिबंधात्मक निंबोळी अर्क (३ मि.ली./लिटर) वापरू शकता.',
    },
    safety: {
      en: 'Tip: Avoid unnecessary pesticide sprays to protect beneficial pollinators and reduce cultivation cost.',
      hi: 'सुझाव: अनावश्यक छिड़काव से बचें जिससे लागत घटे और मित्र कीट सुरक्षित रहें।',
      mr: 'सूचना: अनावश्यक फवारणी टाळा त्यामुळे खर्च कमी होतो आणि मित्र कीटकांचे रक्षण होते.',
    },
  },
};

export interface Translations {
  brand: string;
  welcomeTitle: string;
  welcomeSub: (name: string) => string;
  demoBadge: string;
  voiceBtn: string;
  weatherCond: string;
  weatherLoc: (district: string) => string;
  forecastBtn: string;
  hideForecastBtn: string;
  humidity: string;
  rain: string;
  wind: string;
  weatherAlert: string;
  mandiHeading: string;
  seeAll: string;
  quickTools: string;
  toolDoctor: string;
  toolDoctorSub: string;
  toolFert: string;
  toolFertSub: string;
  toolSchemes: string;
  toolSchemesSub: string;
  tipsTitle: string;
  tip1Title: string;
  tip1Body: string;
  tip2Title: string;
  tip2Body: string;
  mandiPageTitle: string;
  mandiPageSub: string;
  selectCrop: string;
  selectDist: string;
  qtyLabel: string;
  bestBadge: string;
  nearbyHeading: string;
  bestNetTag: string;
  minLbl: string;
  avgLbl: string;
  maxLbl: string;
  doctorPageTitle: string;
  doctorPageSub: string;
  captureBtn: string;
  uploadBtn: string;
  trySample: string;
  sampleBlight: string;
  sampleHealthy: string;
  sampleUnclear: string;
  analysingTitle: string;
  analysingSub: string;
  unclearTitle: string;
  unclearBody: string;
  symptomsTitle: string;
  preventTitle: string;
  treatTitle: string;
  guidePageTitle: string;
  guidePageSub: string;
  tabFert: string;
  tabSchemes: string;
  cropLbl: string;
  soilLbl: string;
  perAcre: string;
  stagesTitle: string;
  sowingLbl: string;
  harvestLbl: string;
  langTitle: string;
  locTitle: string;
  districtLbl: string;
  villageLbl: string;
  nameLbl: string;
  acresLbl: string;
  favTitle: string;
  favHint: string;
  expertTitle: string;
  expertSub: string;
  voiceTitle: string;
  voicePrompt: string;
  voiceExamples: string;
  navHome: string;
  navMandi: string;
  navDoctor: string;
  navGuide: string;
  navProfile: string;
}

export const I18N: Record<Language, Translations> = {
  en: {
    brand: 'Smart Kisan',
    welcomeTitle: 'Welcome to Smart Kisan',
    welcomeSub: (name) => `Namaskar ${name} — your daily farm & market assistant.`,
    demoBadge: 'Demo Data • Rabi Season',
    voiceBtn: 'Ask Voice',
    weatherCond: 'Partly Cloudy',
    weatherLoc: (district) => `${district}, Maharashtra • Sample Weather`,
    forecastBtn: 'Forecast',
    hideForecastBtn: 'Hide',
    humidity: 'Humidity',
    rain: 'Rain',
    wind: 'Wind',
    weatherAlert: 'Light evening showers expected tomorrow. Avoid spraying pesticides after 3 PM.',
    mandiHeading: "Today's Mandi Prices",
    seeAll: 'Compare All',
    quickTools: 'Farm Assistant Tools',
    toolDoctor: 'Crop Disease Detection',
    toolDoctorSub: 'Scan leaf photo for symptoms & treatment',
    toolFert: 'Fertilizer & Pesticide Guide',
    toolFertSub: 'Dosage by crop, soil type & growth stage',
    toolSchemes: 'Government Schemes',
    toolSchemesSub: 'PM-KISAN, Fasal Bima, KCC & Maharashtra grants',
    tipsTitle: 'Farming Tips & Alerts',
    tip1Title: 'Rabi Onion Irrigation Tip',
    tip1Body: 'Irrigate every 8–10 days during bulb development; stop 15 days before harvest for better storage life.',
    tip2Title: 'PM-KISAN e-KYC Reminder',
    tip2Body: 'Verify Aadhaar-linked bank account on pmkisan.gov.in before the next installment release.',
    mandiPageTitle: 'Mandi Price Finder',
    mandiPageSub: 'Compare APMC rates & net profit after transport',
    selectCrop: 'Select Crop',
    selectDist: 'State / District',
    qtyLabel: 'Your Harvest Quantity (Quintals)',
    bestBadge: 'Most Profitable After Transport',
    nearbyHeading: 'Nearby Mandis Comparison',
    bestNetTag: 'Best Net',
    minLbl: 'Min',
    avgLbl: 'Average',
    maxLbl: 'Max',
    doctorPageTitle: 'AI Crop Doctor',
    doctorPageSub: 'Upload or capture a leaf photo for diagnosis',
    captureBtn: 'Take Photo',
    uploadBtn: 'Upload',
    trySample: 'Try sample:',
    sampleBlight: 'Tomato Blight',
    sampleHealthy: 'Healthy Leaf',
    sampleUnclear: 'Unclear Photo',
    analysingTitle: 'Analysing leaf photograph...',
    analysingSub: 'Checking spots, discoloration, and fungal patterns',
    unclearTitle: 'Image Unclear — Please Retake',
    unclearBody: 'The leaf is out of focus or too dark. Hold your phone 15–20 cm away in daylight and capture a single leaf clearly.',
    symptomsTitle: 'Observed Symptoms',
    preventTitle: 'Preventive Measures',
    treatTitle: 'Treatment & Safety Warning',
    guidePageTitle: 'Farming & Schemes Guide',
    guidePageSub: 'Fertilizer schedule, crop stages & govt benefits',
    tabFert: 'Fertilizer Guide',
    tabSchemes: 'Govt Schemes',
    cropLbl: 'Crop',
    soilLbl: 'Soil Type',
    perAcre: 'Per Acre',
    stagesTitle: 'Growing Stages & Irrigation',
    sowingLbl: 'Sowing Window',
    harvestLbl: 'Harvesting',
    langTitle: 'App Language / भाषा',
    locTitle: 'Village & District',
    districtLbl: 'District',
    villageLbl: 'Village / Taluka',
    nameLbl: 'Farmer Name',
    acresLbl: 'Land Area (Acres)',
    favTitle: 'Saved Crops & Mandis',
    favHint: 'Tap to add or remove from your quick preferences',
    expertTitle: 'Kisan Call Center & KVK Expert',
    expertSub: 'Toll-free agricultural helpline (6 AM – 10 PM)',
    voiceTitle: 'Smart Kisan Voice',
    voicePrompt: 'Speak in Marathi, Hindi, or English',
    voiceExamples: 'Try a quick command below or speak into your microphone:',
    navHome: 'Home',
    navMandi: 'Mandi',
    navDoctor: 'Crop Doctor',
    navGuide: 'Farming Guide',
    navProfile: 'Profile',
  },
  hi: {
    brand: 'स्मार्ट किसान',
    welcomeTitle: 'स्मार्ट किसान में आपका स्वागत है',
    welcomeSub: (name) => `नमस्कार ${name} — आपका दैनिक खेती और मंडी सहायक।`,
    demoBadge: 'डेमो डेटा • रबी सीजन',
    voiceBtn: 'बोलकर पूछें',
    weatherCond: 'आंशिक बादल',
    weatherLoc: (district) => `${district}, महाराष्ट्र • नमूना मौसम`,
    forecastBtn: 'पूर्वानुमान',
    hideForecastBtn: 'छुपाएं',
    humidity: 'नमी',
    rain: 'बारिश',
    wind: 'हवा',
    weatherAlert: 'कल शाम हल्की बारिश की संभावना है। दोपहर 3 बजे के बाद छिड़काव न करें।',
    mandiHeading: 'आज के मंडी भाव',
    seeAll: 'सभी देखें',
    quickTools: 'कृषि सहायक उपकरण',
    toolDoctor: 'फसल रोग पहचान',
    toolDoctorSub: 'पत्ती की फोटो से रोग और उपचार जानें',
    toolFert: 'खाद और कीटनाशक गाइड',
    toolFertSub: 'फसल और मिट्टी के अनुसार सही मात्रा',
    toolSchemes: 'सरकारी योजनाएं',
    toolSchemesSub: 'पीएम-किसान, फसल बीमा, केसीसी और राज्य योजनाएं',
    tipsTitle: 'खेती सुझाव और अलर्ट',
    tip1Title: 'रबी प्याज सिंचाई सुझाव',
    tip1Body: 'कंद विकास के समय हर 8–10 दिन में सिंचाई करें; भंडारण बढ़ाने के लिए खुदाई से 15 दिन पहले पानी रोक दें।',
    tip2Title: 'पीएम-किसान ई-केवाईसी अनुस्मारक',
    tip2Body: 'अगली किश्त जारी होने से पहले pmkisan.gov.in पर आधार से जुड़ा बैंक खाता सत्यापित करें।',
    mandiPageTitle: 'मंडी भाव खोजें',
    mandiPageSub: 'एपीएमसी दरें और परिवहन के बाद शुद्ध लाभ देखें',
    selectCrop: 'फसल चुनें',
    selectDist: 'राज्य / जिला',
    qtyLabel: 'आपकी उपज मात्रा (क्विंटल)',
    bestBadge: 'परिवहन के बाद सर्वाधिक लाभ',
    nearbyHeading: 'नजदीकी मंडियों की तुलना',
    bestNetTag: 'सर्वश्रेष्ठ लाभ',
    minLbl: 'न्यूनतम',
    avgLbl: 'औसत',
    maxLbl: 'अधिकतम',
    doctorPageTitle: 'एआई फसल डॉक्टर',
    doctorPageSub: 'जांच के लिए पत्ती की फोटो अपलोड करें',
    captureBtn: 'फोटो लें',
    uploadBtn: 'अपलोड करें',
    trySample: 'नमूना आज़माएं:',
    sampleBlight: 'टमाटर झुलसा',
    sampleHealthy: 'स्वस्थ पत्ती',
    sampleUnclear: 'अस्पष्ट फोटो',
    analysingTitle: 'पत्ती की फोटो का विश्लेषण हो रहा है...',
    analysingSub: 'धब्बे, रंग परिवर्तन और फफूंद पैटर्न की जांच',
    unclearTitle: 'फोटो स्पष्ट नहीं — पुनः प्रयास करें',
    unclearBody: 'पत्ती धुंधली या बहुत अंधेरे में है। दिन की रोशनी में 15–20 सेमी दूरी से एक पत्ती की साफ फोटो लें।',
    symptomsTitle: 'मुख्य लक्षण',
    preventTitle: 'बचाव के उपाय',
    treatTitle: 'उपचार और सुरक्षा चेतावनी',
    guidePageTitle: 'खेती और योजना गाइड',
    guidePageSub: 'खाद समय सारिणी, फसल चरण और सरकारी लाभ',
    tabFert: 'खाद गाइड',
    tabSchemes: 'सरकारी योजनाएं',
    cropLbl: 'फसल',
    soilLbl: 'मिट्टी का प्रकार',
    perAcre: 'प्रति एकड़',
    stagesTitle: 'फसल चरण और सिंचाई',
    sowingLbl: 'बुवाई समय',
    harvestLbl: 'कटाई समय',
    langTitle: 'ऐप की भाषा / Language',
    locTitle: 'गांव और जिला',
    districtLbl: 'जिला',
    villageLbl: 'गांव / तहसील',
    nameLbl: 'किसान का नाम',
    acresLbl: 'भूमि क्षेत्र (एकड़)',
    favTitle: 'सहेजी गई फसलें और मंडियां',
    favHint: 'अपनी पसंद जोड़ने या हटाने के लिए टैप करें',
    expertTitle: 'किसान कॉल सेंटर और विशेषज्ञ',
    expertSub: 'टोल-फ्री कृषि हेल्पलाइन (सुबह 6 – रात 10)',
    voiceTitle: 'स्मार्ट किसान वॉयस',
    voicePrompt: 'मराठी, हिंदी या अंग्रेजी में बोलें',
    voiceExamples: 'नीचे दिए गए त्वरित आदेश चुनें या माइक पर बोलें:',
    navHome: 'होम',
    navMandi: 'मंडी',
    navDoctor: 'फसल डॉक्टर',
    navGuide: 'खेती गाइड',
    navProfile: 'प्रोफ़ाइल',
  },
  mr: {
    brand: 'स्मार्ट किसान',
    welcomeTitle: 'स्मार्ट किसानमध्ये आपले स्वागत आहे',
    welcomeSub: (name) => `नमस्कार ${name} — तुमचा दैनंदिन शेती व बाजार मदतनीस.`,
    demoBadge: 'डेमो डेटा • रब्बी हंगाम',
    voiceBtn: 'बोलून विचारा',
    weatherCond: 'अंशतः ढगाळ',
    weatherLoc: (district) => `${district}, महाराष्ट्र • नमुना हवामान`,
    forecastBtn: 'अंदाज',
    hideForecastBtn: 'लपवा',
    humidity: 'आर्द्रता',
    rain: 'पाऊस',
    wind: 'वारा',
    weatherAlert: 'उद्या संध्याकाळी हलक्या पावसाची शक्यता आहे. दुपारी ३ नंतर फवारणी टाळा.',
    mandiHeading: 'आजचे बाजारभाव',
    seeAll: 'तुलना करा',
    quickTools: 'शेती मदतनीस साधने',
    toolDoctor: 'पिक रोग तपासणी',
    toolDoctorSub: 'पानाच्या फोटोवरून रोग व उपाय पहा',
    toolFert: 'खते व कीटकनाशक मार्गदर्शक',
    toolFertSub: 'पिक व जमिनीनुसार योग्य प्रमाण',
    toolSchemes: 'शासकीय योजना',
    toolSchemesSub: 'पीएम-किसान, पीक विमा, केसीसी व महाराष्ट्र योजना',
    tipsTitle: 'शेती सल्ला व सूचना',
    tip1Title: 'रब्बी कांदा पाणी व्यवस्थापन',
    tip1Body: 'कांदा पोसताना दर ८–१० दिवसांनी पाणी द्या; चांगल्या साठवणीसाठी काढणीपूर्वी १५ दिवस पाणी बंद करा.',
    tip2Title: 'पीएम-किसान ई-केवायसी सूचना',
    tip2Body: 'पुढील हप्त्यापूर्वी pmkisan.gov.in वर आधार संलग्न बँक खाते तपासून घ्या.',
    mandiPageTitle: 'बाजारभाव शोधक',
    mandiPageSub: 'बाजार समिती दर व वाहतूक खर्चानंतरचा नफा पहा',
    selectCrop: 'पिक निवडा',
    selectDist: 'राज्य / जिल्हा',
    qtyLabel: 'तुमचे उत्पादन (क्विंटल)',
    bestBadge: 'वाहतूक खर्चानंतर सर्वाधिक नफा',
    nearbyHeading: 'जवळील बाजार समित्यांची तुलना',
    bestNetTag: 'सर्वोत्तम नफा',
    minLbl: 'किमान',
    avgLbl: 'सरासरी',
    maxLbl: 'कमाल',
    doctorPageTitle: 'एआय पिक डॉक्टर',
    doctorPageSub: 'तपासणीसाठी पानाचा फोटो अपलोड करा',
    captureBtn: 'फोटो घ्या',
    uploadBtn: 'अपलोड करा',
    trySample: 'नमुना पहा:',
    sampleBlight: 'टोमॅटो करपा',
    sampleHealthy: 'निरोगी पान',
    sampleUnclear: 'अस्पष्ट फोटो',
    analysingTitle: 'पानाच्या फोटोचे विश्लेषण सुरू आहे...',
    analysingSub: 'ठिपके, रंग बदल आणि बुरशी लक्षणे तपासत आहोत',
    unclearTitle: 'फोटो स्पष्ट नाही — पुन्हा फोटो घ्या',
    unclearBody: 'पान अस्पष्ट किंवा अंधारात आहे. दिवसाच्या प्रकाशात १५–२० सेंमी अंतरावरून एका पानाचा स्पष्ट फोटो घ्या.',
    symptomsTitle: 'दिसणारी लक्षणे',
    preventTitle: 'प्रतिबंधात्मक उपाय',
    treatTitle: 'उपचार व सुरक्षा सूचना',
    guidePageTitle: 'शेती व योजना माहिती',
    guidePageSub: 'खत वेळापत्रक, पिक अवस्था व शासकीय लाभ',
    tabFert: 'खत मार्गदर्शक',
    tabSchemes: 'शासकीय योजना',
    cropLbl: 'पिक',
    soilLbl: 'मातीचा प्रकार',
    perAcre: 'प्रति एकर',
    stagesTitle: 'वाढीचे टप्पे व पाणी व्यवस्थापन',
    sowingLbl: 'लागवड कालावधी',
    harvestLbl: 'काढणी कालावधी',
    langTitle: 'अॅपची भाषा / Language',
    locTitle: 'गाव व जिल्हा',
    districtLbl: 'जिल्हा',
    villageLbl: 'गाव / तालुका',
    nameLbl: 'शेतकऱ्याचे नाव',
    acresLbl: 'जमीन क्षेत्र (एकर)',
    favTitle: 'जतन केलेली पिके व बाजार',
    favHint: 'पसंती जोडण्यासाठी किंवा काढण्यासाठी टॅप करा',
    expertTitle: 'किसान कॉल सेंटर व तज्ञ सल्ला',
    expertSub: 'टोल-फ्री कृषी मदत केंद्र (सकाळी ६ – रात्री १०)',
    voiceTitle: 'स्मार्ट किसान व्हॉइस',
    voicePrompt: 'मराठी, हिंदी किंवा इंग्रजीमध्ये बोला',
    voiceExamples: 'खालील पर्याय निवडा किंवा माईकवर बोला:',
    navHome: 'मुख्यपृष्ठ',
    navMandi: 'बाजारभाव',
    navDoctor: 'पिक डॉक्टर',
    navGuide: 'शेती माहिती',
    navProfile: 'प्रोफाइल',
  },
};

export const FORECAST_DAYS = [
  { day: 'Sun', icon: 'wb_sunny', temp: '30°', color: 'text-light-secondary' },
  { day: 'Mon', icon: 'rainy', temp: '26°', color: 'text-light-primary' },
  { day: 'Tue', icon: 'partly_cloudy_day', temp: '28°', color: 'text-light-secondary' },
  { day: 'Wed', icon: 'wb_sunny', temp: '31°', color: 'text-light-secondary' },
];

export function formatINR(num: number): string {
  return '₹' + Math.round(num).toLocaleString('en-IN');
}
