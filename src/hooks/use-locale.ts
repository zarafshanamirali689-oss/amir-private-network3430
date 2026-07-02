"use client";

import { useState, useEffect, useCallback } from "react";
import type { Locale } from "@/i18n/config";

type Messages = Record<string, unknown>;

let cachedMessages: Record<string, Messages> = {};

async function loadMessages(locale: Locale): Promise<Messages> {
  if (cachedMessages[locale]) {
    return cachedMessages[locale];
  }
  const messages = await import(`@/i18n/messages/${locale}.json`);
  cachedMessages[locale] = messages.default;
  return messages.default;
}

function getNestedValue(obj: Record<string, unknown>, path: string): string {
  const keys = path.split(".");
  let current: unknown = obj;

  for (const key of keys) {
    if (current === null || current === undefined) {
      return path;
    }
    current = (current as Record<string, unknown>)[key];
  }

  return typeof current === "string" ? current : path;
}

export function useLocale() {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [messages, setMessages] = useState<Messages>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem("locale") as Locale;
    const localeToUse = saved && ["en", "fa"].includes(saved) ? saved : "en";
    setLocaleState(localeToUse);

    loadMessages(localeToUse).then((msgs) => {
      setMessages(msgs);
      setLoading(false);
    });
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem("locale", newLocale);
    document.cookie = `locale=${newLocale};path=/;max-age=31536000`;
    loadMessages(newLocale).then(setMessages);
  }, []);

  const t = useCallback(
    (key: string): string => {
      if (loading) return key;
      return getNestedValue(messages as Record<string, unknown>, key);
    },
    [messages, loading]
  );

  const isRtl = locale === "fa";

  return { locale, setLocale, t, loading, isRtl };
}
