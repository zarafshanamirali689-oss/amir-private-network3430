"use client";

import { useState, useEffect } from "react";
import { Globe } from "lucide-react";
import { locales, localeNames, type Locale } from "@/i18n/config";

interface LanguageSwitcherProps {
  onLocaleChange?: (locale: Locale) => void;
}

export function LanguageSwitcher({ onLocaleChange }: LanguageSwitcherProps) {
  const [currentLocale, setCurrentLocale] = useState<Locale>("en");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("locale") as Locale;
    if (saved && locales.includes(saved)) {
      setCurrentLocale(saved);
    }
  }, []);

  const handleLocaleChange = (locale: Locale) => {
    setCurrentLocale(locale);
    localStorage.setItem("locale", locale);
    document.cookie = `locale=${locale};path=/;max-age=31536000`;
    onLocaleChange?.(locale);
    setIsOpen(false);
    // Reload to apply locale
    window.location.reload();
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-surface-200/60 transition-colors duration-200"
        aria-label="Change language"
      >
        <Globe className="w-4 h-4 text-surface-600" />
        <span className="text-caption-md text-surface-700">
          {localeNames[currentLocale]}
        </span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full mt-1 z-50 bg-surface-50 border border-surface-300/50 rounded-xl shadow-lg py-1 min-w-[120px]">
            {locales.map((locale) => (
              <button
                key={locale}
                onClick={() => handleLocaleChange(locale)}
                className={cn(
                  "w-full px-3 py-2 text-left text-body-sm transition-colors duration-200",
                  currentLocale === locale
                    ? "bg-brand-600/10 text-brand-400"
                    : "text-surface-700 hover:bg-surface-200/60"
                )}
              >
                {localeNames[locale]}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
