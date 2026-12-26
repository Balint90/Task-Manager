import i18next from 'i18next';
import middleware from 'i18next-http-middleware';

import { resources } from './resources';

i18next
  .use(middleware.LanguageDetector)
  .init({
    fallbackLng: 'en',
    resources,
  });

export default i18next;
