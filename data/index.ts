import { ko } from "./ko";
import { en } from "./en";
import type { Content } from "./types";
import type { Locale } from "./locales";

export { locales, defaultLocale, isLocale, type Locale } from "./locales";

const dictionaries: Record<Locale, Content> = { ko, en };

export function getContent(locale: Locale): Content {
  return dictionaries[locale];
}