import React, { createContext, useContext, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { Language, LocalizedText } from '../types/clinic';

interface LanguageContextValue {
  lang: Language;
  t: (text: LocalizedText | string) => string;
  switchLanguage: (nextLang: Language) => void;
  localizedPath: (basePath: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();

  const isHindiRoute =
    location.pathname === '/hi' || location.pathname.startsWith('/hi/');
  const lang: Language = isHindiRoute ? 'hi' : 'en';

  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
  }, [lang]);

  const t = (text: LocalizedText | string): string => {
    if (typeof text === 'string') return text;
    return text[lang] || text.en;
  };

  const localizedPath = (basePath: string): string => {
    const clean = basePath.startsWith('/') ? basePath : `/${basePath}`;
    if (clean === '/admin' || clean.startsWith('/admin/')) return clean;
    if (lang === 'hi') {
      return clean === '/' ? '/hi' : `/hi${clean}`;
    }
    return clean;
  };

  const switchLanguage = (nextLang: Language) => {
    if (nextLang === lang) return;
    const { pathname, search, hash } = location;
    if (pathname.startsWith('/admin')) return;

    let nextPath = pathname;
    if (nextLang === 'hi') {
      nextPath = pathname === '/' ? '/hi' : `/hi${pathname}`;
    } else {
      nextPath = pathname.replace(/^\/hi(?=\/|$)/, '') || '/';
    }
    navigate(`${nextPath}${search}${hash}`);
  };

  return (
    <LanguageContext.Provider value={{ lang, t, switchLanguage, localizedPath }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}
