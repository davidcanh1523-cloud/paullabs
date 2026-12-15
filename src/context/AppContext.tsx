'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'vi' | 'en';
type Theme = 'dark' | 'light';

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  formatPrice: (vndValue: number, hasPrefix?: boolean) => string;
  t: (key: string) => string;
}

const DICTIONARY: Record<string, Record<Language, string>> = {
  // Navigation
  'nav.home': { vi: 'Trang chủ', en: 'Home' },
  'nav.about': { vi: 'Giới thiệu', en: 'About' },
  'nav.demos': { vi: 'Sản phẩm demo', en: 'Demos' },
  'nav.services': { vi: 'Dịch vụ', en: 'Services' },
  'nav.pricing': { vi: 'Bảng giá', en: 'Pricing' },
  'nav.contact': { vi: 'Liên hệ', en: 'Contact' },
  'nav.automation': { vi: 'Automation', en: 'Automation' },
  'nav.quote': { vi: 'Nhận báo giá →', en: 'Get a quote →' },
  'nav.consult': { vi: 'Tư vấn nhanh', en: 'Quick Consult' },

  // Demo Page
  'demos.eyebrow': { vi: '— SẢN PHẨM DEMO', en: '— DEMO SHOWCASE' },
  'demos.title': {
    vi: 'Demo dựng sẵn — chỉnh theo brand là chạy',
    en: 'Ready-made Demos — Tailored to your Brand',
  },
  'demos.subtitle': {
    vi: '25 bản demo cho doanh nghiệp Việt — từ landing page đến hệ thống e-commerce.',
    en: '25 high-performance demos for businesses — from landing pages to custom e-commerce.',
  },
  'demos.tab.all': { vi: 'Tất cả', en: 'All' },
  'demos.tab.landing': { vi: 'Landing Page', en: 'Landing' },
  'demos.tab.webapp': { vi: 'Web App', en: 'Web App' },
  'demos.tab.ecommerce': { vi: 'E-commerce', en: 'E-commerce' },
  'demos.tab.automation': { vi: 'Automation', en: 'Automation' },
  'demos.industry': { vi: 'NGÀNH:', en: 'INDUSTRY:' },
  'demos.all_industries': { vi: 'Tất cả ngành', en: 'All Industries' },
  'demos.view_detail': { vi: 'Xem chi tiết →', en: 'View Details →' },
  'demos.request_build': { vi: 'Đặt làm bản này', en: 'Request this build' },
  'demos.delivery_time': { vi: 'Bàn giao: 24 - 48h', en: 'Deploy in 24 - 48h' },
  'demos.count_suffix': { vi: 'bản demo', en: 'demos' },

  // General
  'common.close': { vi: 'Đóng', en: 'Close' },
  'common.contact_zalo': { vi: 'Nhắn Zalo', en: 'Chat on Zalo' },
  'common.call': { vi: 'Gọi trực tiếp', en: 'Call Lead Dev' },
  'common.source_code': { vi: 'Bàn giao 100% Source Code', en: '100% Source Code Included' },
  'common.pagespeed': { vi: 'Chỉ cọc 10% khởi động', en: '10% Deposit Upfront' },
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('vi');
  const [theme, setTheme] = useState<Theme>('dark');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Load stored preferences
    const storedLang = localStorage.getItem('paul_labs_lang') as Language;
    if (storedLang && (storedLang === 'vi' || storedLang === 'en')) {
      setLanguage(storedLang);
    }

    const storedTheme = localStorage.getItem('paul_labs_theme') as Theme;
    if (storedTheme && (storedTheme === 'dark' || storedTheme === 'light')) {
      setTheme(storedTheme);
      applyTheme(storedTheme);
    } else {
      applyTheme('dark');
    }
  }, []);

  const applyTheme = (t: Theme) => {
    const root = document.documentElement;
    if (t === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  };

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('paul_labs_lang', lang);
  };

  const toggleLanguage = () => {
    const nextLang = language === 'vi' ? 'en' : 'vi';
    handleSetLanguage(nextLang);
  };

  const handleSetTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    localStorage.setItem('paul_labs_theme', newTheme);
    applyTheme(newTheme);
  };

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    handleSetTheme(next);
  };

  const formatPrice = (vndValue: number, hasPrefix = true): string => {
    if (language === 'en') {
      const usdValue = Math.round(vndValue / 25000);
      if (hasPrefix) return `From $${usdValue}`;
      return `$${usdValue}`;
    }

    // Vietnamese format
    if (vndValue >= 1000000) {
      const millions = vndValue / 1000000;
      const formatted = millions % 1 === 0 ? millions.toString() : millions.toFixed(1).replace('.', ',');
      if (hasPrefix) return `Từ ${formatted}tr`;
      return `${formatted} triệu đ`;
    }

    if (hasPrefix) return `Từ ${(vndValue / 1000).toLocaleString('vi-VN')}k`;
    return `${vndValue.toLocaleString('vi-VN')} đ`;
  };

  const t = (key: string): string => {
    if (DICTIONARY[key]) {
      return DICTIONARY[key][language];
    }
    return key;
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage: handleSetLanguage,
        toggleLanguage,
        theme,
        setTheme: handleSetTheme,
        toggleTheme,
        formatPrice,
        t,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
