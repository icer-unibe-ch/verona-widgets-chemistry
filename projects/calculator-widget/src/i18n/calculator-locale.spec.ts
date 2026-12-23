import { CALCULATOR_TEXTS, parseLocale } from './calculator-locale';

describe('Calculator locale', () => {
  it('reads a language with or without a region', () => {
    expect(parseLocale('fr')).toEqual({ language: 'fr', region: null });
    expect(parseLocale('it-CH')).toEqual({ language: 'it', region: 'CH' });
    expect(parseLocale(' DE_ch ')).toEqual({ language: 'de', region: 'CH' });
  });

  it('does not accept languages without texts', () => {
    for (const languageTag of ['', 'en', 'french', 'fr-', 'toString']) {
      expect(parseLocale(languageTag)).withContext(languageTag).toBeNull();
    }
  });

  it('has no empty text in any language', () => {
    for (const [language, { issues, keyLabels, tooltips }] of Object.entries(CALCULATOR_TEXTS)) {
      for (const [key, text] of Object.entries({ ...issues, ...keyLabels, ...tooltips })) {
        expect(text.trim()).withContext(`${language}: ${key}`).not.toBe('');
      }
    }
  });
});
