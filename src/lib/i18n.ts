export type Lang = 'en' | 'vi';
export type Text = { en: string; vi: string };

/** Static paths for every page: `/x/` (English) and `/vi/x/` (Vietnamese). */
export const localePaths = () => [{ params: { locale: undefined } }, { params: { locale: 'vi' } }];

export const langOf = (locale?: string): Lang => (locale === 'vi' ? 'vi' : 'en');

/** Pick the string for a language: `t(lang)('Work', 'Dự án')` or `t(lang)({ en, vi })`. */
export const t = (lang: Lang) => (a: string | Text, vi?: string) =>
  typeof a === 'string' ? (lang === 'vi' ? (vi ?? a) : a) : a[lang];

/** Internal link for a language. `path` is the English path, e.g. `/work/`. */
export const href = (lang: Lang, path: string) => (lang === 'vi' ? '/vi' + path : path);

/** English path of the current page, always with a trailing slash. */
export const basePath = (pathname: string) => {
  const p = pathname.replace(/^\/vi(?=\/|$)/, '') || '/';
  return p.endsWith('/') ? p : p + '/';
};
