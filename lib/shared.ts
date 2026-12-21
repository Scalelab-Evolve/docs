import { defineI18n } from 'fumadocs-core/i18n';

export const appName = 'RoboEvolve Docs';
export const docsRoute = '/docs';
export const i18n = defineI18n({
  defaultLanguage: 'zh', languages: ['zh', 'en'], parser: 'dir', fallbackLanguage: null,
});
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
