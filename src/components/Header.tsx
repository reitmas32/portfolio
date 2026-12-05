import { useEffect, useState } from 'react';
import { getContent } from '../data';
import { homePath, otherLang, useTranslations, type Lang } from '../i18n/ui';
import { Icon, brandColors } from './icons';

export default function Header({ lang }: { lang: Lang }) {
  const { nav, site } = getContent(lang);
  const t = useTranslations(lang);
  const alt = otherLang(lang);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className="relative z-30 grid grid-cols-[1fr_auto_1fr] items-center px-6 pt-8 sm:px-12 lg:px-20">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={t('menu.open')}
          aria-expanded={open}
          className="group flex h-10 w-10 flex-col justify-center gap-1.5 justify-self-start"
        >
          <span className="h-0.5 w-6 bg-ink-50 transition group-hover:w-7" />
          <span className="h-0.5 w-6 bg-ink-50" />
          <span className="h-0.5 w-6 bg-ink-50 transition group-hover:w-4" />
        </button>

        <a href="#inicio" className="text-xl tracking-tight sm:text-2xl">
          <span className="font-extrabold text-ink-50">{site.logo.strong}</span>
          <span className="font-light text-ink-400">{site.logo.light}</span>
        </a>

        <div className="flex items-center gap-6 justify-self-end">
          <nav className="hidden gap-6 text-sm text-ink-400 lg:flex" aria-label={t('menu.sections')}>
            {nav.slice(1, 4).map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-ink-50">
                {item.label}
              </a>
            ))}
          </nav>
          <a
            href={homePath[alt]}
            hrefLang={alt}
            lang={alt}
            aria-label={t('lang.switch')}
            className="rounded-full border border-ink-700 px-2.5 py-0.5 font-mono text-xs uppercase text-ink-300 transition hover:border-ink-50 hover:text-ink-50"
          >
            {alt}
          </a>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-50 flex flex-col bg-ink-950/95 backdrop-blur-md transition duration-500 ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label={t('menu.label')}
      >
        <div className="flex items-center justify-between px-6 pt-8 sm:px-12 lg:px-20">
          <span className="text-xl tracking-tight sm:text-2xl">
            <span className="font-extrabold text-ink-50">{site.logo.strong}</span>
            <span className="font-light text-ink-400">{site.logo.light}</span>
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t('menu.close')}
            className="relative h-10 w-10"
          >
            <span className="absolute left-2 top-1/2 h-0.5 w-6 rotate-45 bg-ink-50" />
            <span className="absolute left-2 top-1/2 h-0.5 w-6 -rotate-45 bg-ink-50" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col justify-center gap-2 px-6 sm:px-12 lg:px-32" aria-label={t('menu.main')}>
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`group flex items-baseline gap-5 py-1 text-4xl font-medium tracking-tight text-ink-500 transition-all duration-500 hover:text-ink-50 sm:text-6xl ${
                open ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'
              }`}
              style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' }}
            >
              <span className="font-mono text-sm text-ink-600 group-hover:text-ink-300">0{i + 1}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex gap-5 px-6 pb-10 sm:px-12 lg:px-32">
          {site.socials.map((s) => (
            <a
              key={s.url}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              aria-label={s.label}
              style={{ '--brand': brandColors[s.icon] } as React.CSSProperties}
              className="text-ink-400 transition hover:text-(--brand)"
            >
              <Icon name={s.icon} set="social" className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
