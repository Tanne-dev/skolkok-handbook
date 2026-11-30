import {intlLocale, translate, type Locale} from './locale';

export function ingredientAmount(value: number, unit: string, locale: Locale) {
  if (locale === 'sv' && unit === 'ml' && value > 0) {
    if (value >= 100 && value % 25 === 0) {
      value /= 100;
      unit = 'dl';
    } else if (value <= 60 && value % 15 === 0) {
      value /= 15;
      unit = 'msk';
    } else if (value <= 25 && value % 5 === 0) {
      value /= 5;
      unit = 'tsk';
    }
  }

  return new Intl.NumberFormat(intlLocale(locale), {maximumSignificantDigits: 6}).format(value)
    + ' ' + translate(locale, unit);
}
