export type Language = 'en' | 'mr';

type PathsOf<T> = T extends string
  ? ''
  : { [K in keyof T & string]: `${K}` | `${K}.${PathsOf<T[K]>}` }[keyof T & string];

export type TranslationKey = PathsOf<typeof en>;

const en = {
  appName: 'ShetiMitra',
  tagline: 'Your Farm. Your Future. Our Digital Support.',
  nav: {
    home: 'Home',
    features: 'Features',
    about: 'About',
    contact: 'Contact',
    login: 'Login',
    register: 'Register',
    dashboard: 'Dashboard',
    logout: 'Logout',
  },
  hero: {
    badge: 'Digital agriculture platform for Maharashtra',
    title1: 'Your Farm. Your Future.',
    title2: 'Our Digital Support.',
    subtitle:
      'ShetiMitra brings soil guidance, smart crop advice, irrigation planning, market information and farm finance tools to every farmer in Maharashtra — in Marathi and English.',
    ctaPrimary: 'Get Started Free',
    ctaSecondary: 'Explore Features',
    statFarms: 'Farmers supported',
    statCrops: 'Crops in library',
    statDistricts: 'Districts covered',
    statTools: 'Farming tools',
  },
  sections: {
    featuresTitle: 'Everything a farmer needs, in one place',
    featuresSubtitle:
      'Nine practical modules designed with Indian farming realities in mind — from soil to sale.',
    howTitle: 'How ShetiMitra works',
    howSubtitle: 'Three simple steps to start planning your farm digitally.',
    cropsTitle: 'Built for Maharashtra farming',
    cropsSubtitle:
      'From Nashik onions to Nagpur oranges, grape vineyards to sugarcane — ShetiMitra understands local crops and seasons.',
    ctaTitle: 'Ready to plan your next season?',
    ctaSubtitle:
      'Join ShetiMitra free and keep your farm records, plans and expenses in one place.',
    ctaButton: 'Create your free account',
  },
  how: {
    step1Title: 'Create your farmer profile',
    step1Desc:
      'Register with your name, village, district and language preference. Your data stays private and secure.',
    step2Title: 'Add your farms and crops',
    step2Desc:
      'Record land area, soil type and water availability. Get crop advice matched to your conditions.',
    step3Title: 'Plan, track and grow',
    step3Desc:
      'Manage activities, expenses, harvests and market information from one simple dashboard.',
  },
  features: {
    soil: {
      title: 'Soil & Land Management',
      desc: 'Soil type library, testing guidance, land preparation checklist and records for every farm.',
    },
    advisor: {
      title: 'Smart Crop Advisor',
      desc: 'Rule-based crop recommendations matched to your district, soil, water and season.',
    },
    calendar: {
      title: 'Crop Calendar & Activities',
      desc: 'Plan sowing, irrigation, fertiliser and harvest tasks. Track what is done and what is next.',
    },
    irrigation: {
      title: 'Irrigation Planner',
      desc: 'Guidance for drip, sprinkler and mulching — plan water use for your crop and soil.',
    },
    fertilizer: {
      title: 'Fertilizer Calculator',
      desc: 'Calculate fertiliser quantity for your crop and area using verified application rates.',
    },
    protection: {
      title: 'Crop Protection',
      desc: 'Pest and disease information with symptoms, prevention and safe handling guidance.',
    },
    harvest: {
      title: 'Harvest Management',
      desc: 'Maturity guidance, harvest checklists, storage, grading and transport advice.',
    },
    market: {
      title: 'Market Connect',
      desc: 'Compare market information for your crop and get selling guidance for better prices.',
    },
    finance: {
      title: 'Farm Finance & Profit',
      desc: 'Track seed to sale expenses and estimate your profit or loss for every crop.',
    },
    explore: 'Explore this module',
  },
  about: {
    title: 'About ShetiMitra',
    subtitle: 'Digital support for the farmers who feed us',
    p1: 'ShetiMitra (शेतीमित्र — "Friend of Farming") is a full-stack web application built for small, medium and large farmers across Maharashtra, India. It brings practical farming tools — soil records, crop advice, activity planning, finance tracking and market information — into one simple, mobile-friendly platform in Marathi and English.',
    p2: 'Our goal is to make digital support as natural as a trusted friend who knows farming: transparent recommendations, honest estimates, and no invented prices or promises. Where data is illustrative, we say so clearly.',
    missionTitle: 'Our mission',
    missionText:
      'Put practical, trustworthy farming knowledge in every farmer\'s pocket, in their own language.',
    valuesTitle: 'What guides us',
    value1Title: 'Honest by design',
    value1Desc: 'Recommendations follow transparent rules. Estimates are labelled as estimates.',
    value2Title: 'Farmer first',
    value2Desc: 'Simple language, large touch targets, and Marathi alongside English.',
    value3Title: 'Private by default',
    value3Desc: 'Your farm records are yours alone — protected by database-level security.',
  },
  contact: {
    title: 'Contact & Support',
    subtitle: 'Questions about ShetiMitra? We are here to help.',
    formTitle: 'Send a message',
    name: 'Your name',
    email: 'Email',
    message: 'Message',
    send: 'Send message',
    sent: 'Thank you! Your message has been noted. (Demo form — backend integration coming in a later stage.)',
    officeTitle: 'Support hours',
    officeText: 'Monday to Saturday, 9:00 AM – 6:00 PM (IST). Marathi and English support.',
    emailTitle: 'Email us',
    phoneTitle: 'Call us',
    phoneText: '+91 00000 00000 (demo number)',
  },
  footer: {
    about: 'Digital support for Maharashtra farmers — in Marathi and English.',
    product: 'Product',
    support: 'Support',
    legal: 'Legal',
    privacy: 'Privacy policy',
    terms: 'Terms of use',
    faq: 'FAQ',
    help: 'Help centre',
    rights: 'All rights reserved.',
    disclaimer:
      'ShetiMitra provides guidance and estimates only. Crop yields, market prices and profits cannot be guaranteed.',
  },
  auth: {
    loginTitle: 'Welcome back',
    loginSubtitle: 'Sign in to your ShetiMitra account',
    registerTitle: 'Create your farmer account',
    registerSubtitle: 'Free, private, and in your language',
    email: 'Email',
    password: 'Password',
    forgot: 'Forgot password?',
    noAccount: "Don't have an account?",
    haveAccount: 'Already have an account?',
    signingIn: 'Signing in…',
    comingSoon:
      'Accounts arrive in Stage 2, when we connect the live database. This page is ready for it.',
  },
  common: {
    learnMore: 'Learn more',
    loading: 'Loading…',
    error: 'Something went wrong. Please try again.',
    language: 'Language',
  },
} as const;

type Widen<T> = T extends string ? string : { [K in keyof T & string]: Widen<T[K]> };
type Translations = Widen<typeof en>;

const mr: Translations = {
  appName: 'शेतीमित्र',
  tagline: 'तुमचे शेत. तुमचे भविष्य. आमचे डिजिटल सहकार्य.',
  nav: {
    home: 'मुख्यपृष्ठ',
    features: 'सुविधा',
    about: 'आमच्याविषयी',
    contact: 'संपर्क',
    login: 'लॉगिन',
    register: 'नोंदणी',
    dashboard: 'डॅशबोर्ड',
    logout: 'लॉगआउट',
  },
  hero: {
    badge: 'महाराष्ट्रासाठी डिजिटल शेती मंच',
    title1: 'तुमचे शेत. तुमचे भविष्य.',
    title2: 'आमचे डिजिटल सहकार्य.',
    subtitle:
      'शेतीमित्र मातीचे मार्गदर्शन, बुद्धिमान पीक सल्ला, सिंचन नियोजन, बाजार माहिती आणि शेत अर्थव्यवस्थेची साधने महाराष्ट्रातील प्रत्येक शेतकऱ्यापर्यंत — मराठी आणि इंग्रजीत पोहोचवते.',
    ctaPrimary: 'मोफत सुरू करा',
    ctaSecondary: 'सुविधा पहा',
    statFarms: 'लाभार्थी शेतकरी',
    statCrops: 'पीक नोंदी',
    statDistricts: 'जिल्हे',
    statTools: 'शेती साधने',
  },
  sections: {
    featuresTitle: 'शेतकऱ्याला आवश्यक असलेले सर्व काही, एकाच ठिकाणी',
    featuresSubtitle:
      'मातीपासून विक्रीपर्यंत — भारतीय शेतीच्या वास्तवाचा विचार करून बनवलेले नऊ उपयुक्त मोड्यूल.',
    howTitle: 'शेतीमित्र कसे काम करते',
    howSubtitle: 'तुमचे शेत डिजिटली नियोजन करण्याची तीन सोपी पायरी.',
    cropsTitle: 'महाराष्ट्राच्या शेतीसाठी बनवले',
    cropsSubtitle:
      'नाशिकची कांदा ते नागपूरची संत्री, द्राक्षमळे ते ऊस — शेतीमित्र स्थानिक पिके आणि हंगाम समजून घेते.',
    ctaTitle: 'पुढील हंगामाचे नियोजन करण्यास तयार?',
    ctaSubtitle:
      'मोफत शेतीमित्रमध्ये सामील व्हा आणि तुमच्या शेताची नोंदी, नियोजन आणि खर्च एकाच ठिकाणी ठेवा.',
    ctaButton: 'मोफत खाते तयार करा',
  },
  how: {
    step1Title: 'शेतकरी प्रोफाइल तयार करा',
    step1Desc:
      'नाव, गाव, जिल्हा आणि भाषेसह नोंदणी करा. तुमचा डेटा खाजगी आणि सुरक्षित राहतो.',
    step2Title: 'शेत आणि पिके जोडा',
    step2Desc:
      'जमिनीचे क्षेत्र, मातीचा प्रकार आणि पाण्याची उपलब्धता नोंदवा. तुमच्या परिस्थितीनुसार पीक सल्ला मिळवा.',
    step3Title: 'नियोजन, मागोवा आणि प्रगती',
    step3Desc:
      'उपक्रम, खर्च, काढणी आणि बाजार माहिती एका सोप्या डॅशबोर्डवरून व्यवस्थापित करा.',
  },
  features: {
    soil: {
      title: 'माती व जमीन व्यवस्थापन',
      desc: 'माती प्रकार नोंदी, तपासणी मार्गदर्शन, जमीन तयारी यादी आणि प्रत्येक शेतासाठी नोंदी.',
    },
    advisor: {
      title: 'बुद्धिमान पीक सल्लागार',
      desc: 'तुमच्या जिल्हा, माती, पाणी आणि हंगामानुसार पीक शिफारसी.',
    },
    calendar: {
      title: 'पीक दिनदर्शिका व उपक्रम',
      desc: 'पेरणी, सिंचन, खत आणि काढणीची कामे नियोजित करा. पूर्ण झालेली व पुढील कामे पहा.',
    },
    irrigation: {
      title: 'सिंचन नियोजक',
      desc: 'ठिबक, तुषार आणि आच्छादनासाठी मार्गदर्शन — पीक व मातीसाठी पाण्याचे नियोजन.',
    },
    fertilizer: {
      title: 'खत कॅल्क्युलेटर',
      desc: 'पडताळणी केलेल्या दरांचा वापर करून पीक व क्षेत्रासाठी खताचे प्रमाण मोजा.',
    },
    protection: {
      title: 'पीक संरक्षण',
      desc: 'लक्षणे, प्रतिबंध आणि सुरक्षित वापर मार्गदर्शनासह कीड व रोग माहिती.',
    },
    harvest: {
      title: 'काढणी व्यवस्थापन',
      desc: 'परिपक्वता मार्गदर्शन, काढणी यादी, साठवण, ग्रेडिंग व वाहतूक सल्ला.',
    },
    market: {
      title: 'बाजार बांधणी',
      desc: 'तुमच्या पिकासाठी बाजार माहितीची तुलना करा आणि अधिक चांगल्या किमतीसाठी विक्री मार्गदर्शन मिळवा.',
    },
    finance: {
      title: 'शेत अर्थव्यवस्था व नफा',
      desc: 'बी ते विक्रीपर्यंतचे खर्च मागोवा घ्या आणि प्रत्येक पिकासाठी नफा/नुकसानचा अंदाज घ्या.',
    },
    explore: 'हे मोड्यूल पहा',
  },
  about: {
    title: 'शेतीमित्र विषयी',
    subtitle: 'आपल्याला खाऊ घालणाऱ्या शेतकऱ्यांसाठी डिजिटल सहकार्य',
    p1: 'शेतीमित्र हा महाराष्ट्रातील लहान, मध्यम व मोठ्या शेतकऱ्यांसाठी बनवलेला संपूर्ण वेब अनुप्रयोग आहे. मातीच्या नोंदी, पीक सल्ला, उपक्रम नियोजन, अर्थव्यवस्था मागोवा आणि बाजार माहिती — हे सर्व व्यावहारिक साधने मराठी व इंग्रजीत, एका सोप्या मोबाईल-मैत्रीय मंचावर आणते.',
    p2: 'शेती समजणाऱ्या विश्वासू मित्राप्रमाणेच डिजिटल सहकार्य सोपे व्हावे हा आमचा उद्देश. पारदर्शक शिफारसी, प्रामाणिक अंदाज आणि कधीही घडवलेले भाव किंवा आश्वासन नाही. डेटा उदाहरणार्थ असेल तेव्हा आम्ही स्पष्ट सांगतो.',
    missionTitle: 'आमचे उद्दिष्ट',
    missionText:
      'प्रत्येक शेतकऱ्याच्या खिशात, त्याच्याच भाषेत, व्यावहारिक व विश्वासार्ह शेती ज्ञान पोहोचवणे.',
    valuesTitle: 'आमचे मूल्य',
    value1Title: 'प्रामाणिकपणा',
    value1Desc: 'शिफारसी पारदर्शक नियमांवर. अंदाज अंदाजच आहेत हे स्पष्ट सांगितले जाते.',
    value2Title: 'शेतकरी प्रथम',
    value2Desc: 'सोपी भाषा, मोठे बटन आणि मराठी-इंग्रजी दोन्ही.',
    value3Title: 'खाजगीपणा',
    value3Desc: 'तुमच्या शेताच्या नोंदी फक्त तुमच्या — डेटाबेस स्तरावर सुरक्षित.',
  },
  contact: {
    title: 'संपर्क व मदत',
    subtitle: 'शेतीमित्रबाबत प्रश्न? आम्ही मदत करण्यास तयार आहोत.',
    formTitle: 'संदेश पाठवा',
    name: 'तुमचे नाव',
    email: 'ईमेल',
    message: 'संदेश',
    send: 'संदेश पाठवा',
    sent: 'धन्यवाद! तुमचा संदेश नोंदविला गेला आहे. (डेमो फॉर्म — पुढील टप्प्यात बॅकएंड जोडला जाईल.)',
    officeTitle: 'मदत केंद्र वेळ',
    officeText: 'सोमवार ते शनिवार, सकाळी ९ ते संध्याकाळी ६. मराठी व इंग्रजी मदत.',
    emailTitle: 'ईमेल करा',
    phoneTitle: 'फोन करा',
    phoneText: '+९१ ००००० ००००० (डेमो क्रमांक)',
  },
  footer: {
    about: 'महाराष्ट्रातील शेतकऱ्यांसाठी डिजिटल सहकार्य — मराठी व इंग्रजीत.',
    product: 'उत्पादन',
    support: 'मदत',
    legal: 'कायदेशीर',
    privacy: 'गोपनीयता धोरण',
    terms: 'वापर अटी',
    faq: 'वारंवार विचारले जणारे प्रश्न',
    help: 'मदत केंद्र',
    rights: 'सर्व हक्क राखीव.',
    disclaimer:
      'शेतीमित्र फक्त मार्गदर्शन व अंदाज देते. पीक उत्पादन, बाजारभाव आणि नफ्याची हमी दिली जाऊ शकत नाही.',
  },
  auth: {
    loginTitle: 'पुन्हा स्वागत आहे',
    loginSubtitle: 'तुमच्या शेतीमित्र खात्यात प्रवेश करा',
    registerTitle: 'शेतकरी खाते तयार करा',
    registerSubtitle: 'मोफत, खाजगी आणि तुमच्या भाषेत',
    email: 'ईमेल',
    password: 'पासवर्ड',
    forgot: 'पासवर्ड विसरलात?',
    noAccount: 'खाते नाही आहे?',
    haveAccount: 'खाते आधीच आहे?',
    signingIn: 'प्रवेश सुरू…',
    comingSoon:
      'पुढील टप्प्यात, जेव्हा थेट डेटाबेस जोडला जाईल तेव्हा खाती येतील. हे पृष्ठ त्यासाठी सज्ज आहे.',
  },
  common: {
    learnMore: 'अधिक जाणून घ्या',
    loading: 'लोड होत आहे…',
    error: 'काहीतरी चूक झाली. कृपया पुन्हा प्रयत्न करा.',
    language: 'भाषा',
  },
};

export const translations = { en, mr };

export function translate(lang: Language, key: TranslationKey): string {
  let node: unknown = translations[lang];
  for (const part of key.split('.')) {
    if (node && typeof node === 'object' && part in (node as Record<string, unknown>)) {
      node = (node as Record<string, unknown>)[part];
    } else {
      node = translations.en;
      for (const p of key.split('.')) {
        node = (node as Record<string, unknown>)[p];
      }
      break;
    }
  }
  return typeof node === 'string' ? node : key;
}
