'use client';

import { useState, useEffect } from 'react';
import translations from '@/public/locales/translations.json';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import Download from '@/components/Download';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

type LanguageCode = keyof typeof translations;
type StyleTheme = 'minimalist' | 'colorful' | 'professional';

export default function Home() {
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [style, setStyle] = useState<StyleTheme>('minimalist');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Detect browser language
    const browserLang = navigator.language.split('-')[0] as LanguageCode;
    if (browserLang in translations) {
      setLanguage(browserLang);
    }
  }, []);

  const t = translations[language];

  const styleConfig = {
    minimalist: {
      bg: 'bg-white dark:bg-slate-950',
      text: 'text-gray-900 dark:text-gray-100',
      accent: 'bg-blue-600 hover:bg-blue-700',
      card: 'bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-800',
    },
    colorful: {
      bg: 'bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-950 dark:to-blue-950',
      text: 'text-gray-900 dark:text-gray-100',
      accent: 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700',
      card: 'bg-white/80 dark:bg-slate-800/80 backdrop-blur border border-purple-200 dark:border-purple-800',
    },
    professional: {
      bg: 'bg-gray-100 dark:bg-slate-900',
      text: 'text-gray-800 dark:text-gray-200',
      accent: 'bg-slate-700 hover:bg-slate-800',
      card: 'bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-700',
    },
  };

  const config = styleConfig[style];

  return (
    <div className={`${config.bg} ${config.text} transition-colors duration-300`}>
      <Header
        language={language}
        setLanguage={setLanguage}
        style={style}
        setStyle={setStyle}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        t={t}
      />
      <main>
        <Hero t={t} config={config} />
        <Features t={t} config={config} />
        <Testimonials t={t} config={config} />
        <Pricing t={t} config={config} />
        <Download t={t} config={config} />
        <FAQ t={t} config={config} />
        <Contact t={t} config={config} />
      </main>
      <Footer t={t} config={config} />
    </div>
  );
}
