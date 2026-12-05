import { useRef } from 'react';
import { getContent } from '../data';
import { useTranslations, type Lang } from '../i18n/ui';
import { brandColors } from './icons';

export default function Projects({ lang }: { lang: Lang }) {
  const { projects } = getContent(lang);
  const t = useTranslations(lang);
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: 'smooth' });
  };

  return (
    <div>
      <div className="flex items-end justify-between gap-6 px-6 sm:px-12 lg:px-20">
        <div>
          <h2 className="section-title">{t('projects.title')}</h2>
          <p className="mt-3 max-w-md text-sm text-ink-500">
            {t('projects.subtitle')}
          </p>
        </div>
        <div className={projects.length > 3 ? 'hidden gap-2 sm:flex' : 'hidden'}>
          <button type="button" onClick={() => scroll(-1)} aria-label={t('projects.prev')} className="grid h-11 w-11 place-items-center rounded-full border border-ink-600 text-ink-200 transition hover:border-ink-50 hover:text-ink-50">
            ←
          </button>
          <button type="button" onClick={() => scroll(1)} aria-label={t('projects.next')} className="grid h-11 w-11 place-items-center rounded-full border border-ink-600 text-ink-200 transition hover:border-ink-50 hover:text-ink-50">
            →
          </button>
        </div>
      </div>

      <div
        ref={track}
        className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-6 px-6 pb-6 [scrollbar-width:none] sm:scroll-px-12 sm:px-12 lg:scroll-px-20 lg:px-20 [&::-webkit-scrollbar]:hidden"
        tabIndex={0}
        aria-label={t('projects.list')}
      >
        {projects.map((p, i) => (
          <article
            key={p.title}
            style={{ '--accent': brandColors[p.tech[0]] ?? '#fafafa' } as React.CSSProperties}
            className="group relative flex min-h-[300px] w-[82%] shrink-0 snap-start flex-col justify-between overflow-hidden border border-ink-600 bg-gradient-to-br from-ink-800 to-ink-900 p-6 transition duration-300 hover:border-(--accent) hover:shadow-[0_20px_50px_-25px_var(--accent)] sm:w-[340px]"
          >
            {/* Brillo de color que aparece solo en hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-(--accent) opacity-0 blur-3xl transition duration-500 group-hover:opacity-20"
            />
            <span className="absolute right-5 top-5 font-mono text-xs text-ink-600 transition group-hover:text-ink-400">
              {String(i + 1).padStart(2, '0')} / {p.year}
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-widest text-ink-500 transition group-hover:text-(--accent)">{p.kicker}</p>
              <h3 className="mt-4 text-2xl font-medium tracking-tight text-ink-50">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-300">{p.description}</p>
            </div>
            <div className="mt-6">
              <ul className="mb-5 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <li
                    key={t}
                    style={{ '--tc': brandColors[t] ?? '#d4d4d4' } as React.CSSProperties}
                    className="rounded-full border border-ink-700 px-2.5 py-0.5 text-[11px] text-ink-400 transition group-hover:border-(--tc)/50 group-hover:text-(--tc)"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <div className="flex gap-2">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="btn !px-3 !py-1.5 !text-xs">
                    {t('projects.live')}
                  </a>
                )}
                {p.repo && (
                  <a href={p.repo} target="_blank" rel="noreferrer" className={p.live ? 'btn-ghost !px-3 !py-1.5 !text-xs' : 'btn !px-3 !py-1.5 !text-xs'}>
                    {t('projects.code')}
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
        <a
          href="https://github.com/reitmas32?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="flex min-h-[300px] w-[60%] shrink-0 snap-start flex-col items-center justify-center gap-3 border border-dashed border-ink-700 text-ink-500 transition hover:border-ink-300 hover:text-ink-50 sm:w-[240px]"
        >
          <span className="text-3xl">→</span>
          <span className="text-sm">{t('projects.all')}</span>
        </a>
      </div>
    </div>
  );
}
