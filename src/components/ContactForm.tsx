import { useState, type FormEvent } from 'react';
import { getContent } from '../data';
import { useTranslations, type Lang } from '../i18n/ui';

export default function ContactForm({ lang }: { lang: Lang }) {
  const { site } = getContent(lang);
  const t = useTranslations(lang);
  const linkedin = site.socials.find((s) => s.icon === 'linkedin')?.url ?? '';
  const [note, setNote] = useState('');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') ?? '');
    const from = String(data.get('email') ?? '');
    const message = String(data.get('message') ?? '');
    const body = `${message}\n\n— ${name}${from ? ` (${from})` : ''}`;

    if (site.email) {
      const subject = `${t('form.subject')} — ${name}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setNote(t('form.mailOpened'));
      return;
    }
    try {
      await navigator.clipboard.writeText(body);
      setNote(t('form.copied'));
    } catch {
      setNote(t('form.toLinkedin'));
    }
    window.open(linkedin, '_blank', 'noopener');
  };

  const field =
    'w-full border-0 border-b border-ink-300 bg-transparent px-0 pb-2 pt-1 text-sm text-ink-950 placeholder:text-ink-400 focus:border-ink-950 focus:outline-none focus:ring-0';
  const label = 'block text-[10px] font-semibold uppercase tracking-widest text-ink-500';

  return (
    <div className="bg-ink-50 p-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
      <form onSubmit={onSubmit} className="space-y-6 border border-ink-950 p-6 sm:p-8">
        <label className="block">
          <span className={label}>{t('form.name')}</span>
          <input name="name" required autoComplete="name" placeholder={t('form.namePh')} className={field} />
        </label>
        <label className="block">
          <span className={label}>{t('form.email')}</span>
          <input name="email" type="email" required autoComplete="email" placeholder={t('form.emailPh')} className={field} />
        </label>
        <label className="block">
          <span className={label}>{t('form.message')}</span>
          <textarea name="message" required rows={4} placeholder={t('form.messagePh')} className={`${field} resize-none`} />
        </label>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-xs text-ink-500" aria-live="polite">{note}</p>
          <button type="submit" className="ml-auto rounded-md bg-ink-950 px-5 py-2.5 text-xs font-medium text-ink-50 transition hover:bg-ink-700">
            {t('form.send')}
          </button>
        </div>
      </form>
    </div>
  );
}
