import React, { createContext, useContext, useState } from 'react';

type Language = 'english' | 'hindi' | 'odia' | 'marathi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: any = {
  english: {
    welcome: 'Welcome to AgriCare',
    dashboard: 'Dashboard',
    disease: 'Disease Detection',
    soil: 'Soil Recommendation',
    alerts: 'Alerts',
    profile: 'Profile',
    continue: 'Continue',
  },
  hindi: {
    welcome: 'एग्रीकेयर में आपका स्वागत है',
    dashboard: 'डैशबोर्ड',
    disease: 'रोग पहचान',
    soil: 'मिट्टी सुझाव',
    alerts: 'सूचनाएं',
    profile: 'प्रोफाइल',
    continue: 'आगे बढ़ें',
  },
  odia: {
    welcome: 'AgriCare କୁ ସ୍ୱାଗତ',
    dashboard: 'ଡାଶବୋର୍ଡ',
    disease: 'ରୋଗ ଚିହ୍ନଟ',
    soil: 'ମାଟି ପରାମର୍ଶ',
    alerts: 'ସତର୍କତା',
    profile: 'ପ୍ରୋଫାଇଲ',
    continue: 'ଆଗକୁ ବଢନ୍ତୁ',
  },
  marathi: {
    welcome: 'AgriCare मध्ये आपले स्वागत आहे',
    dashboard: 'डॅशबोर्ड',
    disease: 'रोग ओळख',
    soil: 'माती शिफारस',
    alerts: 'सूचना',
    profile: 'प्रोफाइल',
    continue: 'पुढे जा',
  },
};

export const LanguageProvider = ({ children }: any) => {
  const [language, setLanguage] = useState<Language>('english');

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};