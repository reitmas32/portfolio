// Textos fijos de la interfaz por idioma. El contenido (experiencia, proyectos…)
// vive en src/data/site.ts (español) y src/data/site.en.ts (inglés).

export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

export const ui = {
  es: {
    'hero.hello': 'Hola',
    'hero.iam': 'Soy',
    'hero.in': 'en',
    'hero.aboutMe': 'Conóceme',
    'hero.projects': 'Ver proyectos',
    'hero.scroll': 'scroll down',
    'about.title': 'Sobre mí',
    'about.photoAlt': 'dando una charla en Unicon Hack',
    'projects.title': 'Proyectos destacados',
    'projects.subtitle': 'Herramientas open source para desplegar y operar infraestructura de forma segura.',
    'projects.prev': 'Proyectos anteriores',
    'projects.next': 'Siguientes proyectos',
    'projects.list': 'Lista de proyectos',
    'projects.live': 'Ver en vivo',
    'projects.code': 'Código',
    'projects.all': 'Ver todo en GitHub',
    'skills.title': 'Mis skills',
    'skills.subtitle': 'Las herramientas con las que trabajo a diario, del backend al despliegue.',
    'exp.title': 'Experiencia',
    'exp.linkedin': 'Ver en LinkedIn →',
    'exp.current': 'Actual',
    'exp.details': 'Ver detalles →',
    'exp.detailsOf': 'Ver detalles de {title} en {company}',
    'exp.logoOf': 'Logo de {company}',
    'exp.close': 'Cerrar',
    'contact.title': '¿Hablamos?',
    'contact.text':
      '¿Tienes un proyecto, una idea o una vacante? Escríbeme y te respondo lo antes posible. También me encuentras en mis redes.',
    'contact.email': 'Correo:',
    'contact.location': 'Ubicación:',
    'form.name': 'Nombre',
    'form.namePh': 'Tu nombre completo',
    'form.email': 'Correo',
    'form.emailPh': 'tu@correo.com',
    'form.message': 'Mensaje',
    'form.messagePh': 'Cuéntame sobre tu proyecto…',
    'form.send': 'Enviar mensaje',
    'form.subject': 'Contacto desde el portafolio',
    'form.mailOpened': 'Se abrió tu cliente de correo con el mensaje listo.',
    'form.copied': 'Mensaje copiado. Pégalo en LinkedIn, que se abrió en otra pestaña.',
    'form.toLinkedin': 'Te llevo a LinkedIn para que me escribas por ahí.',
    'menu.open': 'Abrir menú',
    'menu.close': 'Cerrar menú',
    'menu.label': 'Menú',
    'menu.main': 'Menú principal',
    'menu.sections': 'Secciones',
    'lang.switch': 'Ver en inglés',
    'footer.made': 'Hecho con Astro, React y Tailwind',
  },
  en: {
    'hero.hello': 'Hi',
    'hero.iam': "I'm",
    'hero.in': 'in',
    'hero.aboutMe': 'About me',
    'hero.projects': 'See projects',
    'hero.scroll': 'scroll down',
    'about.title': 'About me',
    'about.photoAlt': 'giving a talk at Unicon Hack',
    'projects.title': 'Featured projects',
    'projects.subtitle': 'Open source tools to deploy and operate infrastructure safely.',
    'projects.prev': 'Previous projects',
    'projects.next': 'Next projects',
    'projects.list': 'Project list',
    'projects.live': 'Live',
    'projects.code': 'Code',
    'projects.all': 'See everything on GitHub',
    'skills.title': 'My skills',
    'skills.subtitle': 'The tools I use every day, from backend to deployment.',
    'exp.title': 'Experience',
    'exp.linkedin': 'See on LinkedIn →',
    'exp.current': 'Current',
    'exp.details': 'See details →',
    'exp.detailsOf': 'See details of {title} at {company}',
    'exp.logoOf': '{company} logo',
    'exp.close': 'Close',
    'contact.title': "Let's talk",
    'contact.text':
      'Got a project, an idea or an open role? Write to me and I will get back to you as soon as I can. You can also find me on social media.',
    'contact.email': 'Email:',
    'contact.location': 'Location:',
    'form.name': 'Name',
    'form.namePh': 'Your full name',
    'form.email': 'Email',
    'form.emailPh': 'you@email.com',
    'form.message': 'Message',
    'form.messagePh': 'Tell me about your project…',
    'form.send': 'Send message',
    'form.subject': 'Contact from the portfolio',
    'form.mailOpened': 'Your email client opened with the message ready.',
    'form.copied': 'Message copied. Paste it on LinkedIn, which opened in another tab.',
    'form.toLinkedin': 'Taking you to LinkedIn so you can message me there.',
    'menu.open': 'Open menu',
    'menu.close': 'Close menu',
    'menu.label': 'Menu',
    'menu.main': 'Main menu',
    'menu.sections': 'Sections',
    'lang.switch': 'Ver en español',
    'footer.made': 'Made with Astro, React and Tailwind',
  },
} as const;

export type UIKey = keyof (typeof ui)['es'];

export function useTranslations(lang: Lang) {
  return (key: UIKey, vars?: Record<string, string>) => {
    let text: string = ui[lang][key] ?? ui[defaultLang][key];
    for (const [k, v] of Object.entries(vars ?? {})) text = text.replace(`{${k}}`, v);
    return text;
  };
}

/** Ruta de la página principal en cada idioma. */
export const homePath: Record<Lang, string> = { es: '/', en: '/en/' };

export function otherLang(lang: Lang): Lang {
  return lang === 'es' ? 'en' : 'es';
}
