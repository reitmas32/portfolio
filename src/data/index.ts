import * as es from './site';
import * as en from './site.en';
import type { Lang } from '../i18n/ui';

const content = { es, en };

/** Contenido del portafolio en el idioma pedido. */
export function getContent(lang: Lang) {
  return content[lang];
}
