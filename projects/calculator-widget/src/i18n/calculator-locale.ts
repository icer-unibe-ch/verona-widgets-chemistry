import type { CalculatorTexts } from './calculator-texts';
import { GERMAN_TEXTS } from './de';
import { FRENCH_TEXTS } from './fr';
import { ITALIAN_TEXTS } from './it';

export type CalculatorLanguage = 'de' | 'fr' | 'it';

export interface CalculatorLocale {
  readonly language: CalculatorLanguage;
  /** Upper-case region code, e.g. `CH`, which tells keyboard layouts apart */
  readonly region: null | string;
}

export const DEFAULT_LOCALE: CalculatorLocale = { language: 'de', region: null };

export const CALCULATOR_TEXTS: Readonly<Record<CalculatorLanguage, CalculatorTexts>> = {
  de: GERMAN_TEXTS,
  fr: FRENCH_TEXTS,
  it: ITALIAN_TEXTS,
};

const LANGUAGE_TAG_PATTERN = /^(?<language>[a-z]{2})(?:[-_](?<region>[a-z]{2}))?$/i;

/** Reads a language tag such as `fr` or `fr-CH`; `null` if the calculator does not know the language. */
export function parseLocale(languageTag: string): null | CalculatorLocale {
  const tagParts = LANGUAGE_TAG_PATTERN.exec(languageTag.trim())?.groups;
  const language = tagParts?.['language'].toLowerCase();
  if (language === undefined || !isCalculatorLanguage(language)) return null;
  return { language, region: tagParts?.['region']?.toUpperCase() ?? null };
}

function isCalculatorLanguage(language: string): language is CalculatorLanguage {
  return Object.hasOwn(CALCULATOR_TEXTS, language);
}
