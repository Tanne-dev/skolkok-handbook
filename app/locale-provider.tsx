'use client';

import {createContext, useContext, useEffect, useState, type ReactNode} from 'react';
import {LOCALE_COOKIE, pageTitle, translate, type Locale} from '../lib/locale';

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (text: string, ...values: Array<string | number>) => string;
};

const LocaleContext = createContext<LocaleContextValue>({
  locale: 'vi',
  setLocale: () => {},
  t: (text, ...values) => translate('vi', text, ...values),
});

export default function LocaleProvider({initialLocale, children}: {initialLocale: Locale; children: ReactNode}) {
  const [locale, updateLocale] = useState(initialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = pageTitle(locale);
  }, [locale]);

  function setLocale(next: Locale) {
    document.cookie = `${LOCALE_COOKIE}=${next}; Path=/; Max-Age=31536000; SameSite=Lax${location.protocol === 'https:' ? '; Secure' : ''}`;
    updateLocale(next);
  }

  return (
    <LocaleContext.Provider value={{locale, setLocale, t: (text, ...values) => translate(locale, text, ...values)}}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}

export function LocaleText({text}: {text: string}) {
  return useLocale().t(text);
}

export function LocaleSwitch({disabled = false}: {disabled?: boolean}) {
  const {locale, setLocale, t} = useLocale();

  return (
    <div className="locale-switch" role="group" aria-label={t('Ngôn ngữ giao diện')}>
      <button type="button" lang="vi" aria-pressed={locale === 'vi'} disabled={disabled} onClick={() => setLocale('vi')}>
        Tiếng Việt
      </button>
      <button type="button" lang="sv" aria-pressed={locale === 'sv'} disabled={disabled} onClick={() => setLocale('sv')}>
        Svenska
      </button>
    </div>
  );
}
