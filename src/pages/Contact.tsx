import { useState } from 'react';
import type { FormEvent } from 'react';
import { Mail, Phone, Clock, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="py-16">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">{t('appName')}</span>
          <h1 className="mt-4 font-display text-3xl font-semibold text-forest sm:text-4xl">{t('contact.title')}</h1>
          <p className="mt-3 text-ink-soft">{t('contact.subtitle')}</p>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-3">
          <div className="card p-6 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Clock className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-semibold text-forest">{t('contact.officeTitle')}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t('contact.officeText')}</p>
          </div>
          <div className="card p-6 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Mail className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-semibold text-forest">{t('contact.emailTitle')}</h2>
            <p className="mt-2 text-sm text-ink-soft">support@shetimitra.in</p>
          </div>
          <div className="card p-6 text-center">
            <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Phone className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-semibold text-forest">{t('contact.phoneTitle')}</h2>
            <p className="mt-2 text-sm text-ink-soft">{t('contact.phoneText')}</p>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-2xl">
          <div className="card p-8">
            <h2 className="font-display text-xl font-semibold text-forest">{t('contact.formTitle')}</h2>
            {sent ? (
              <p className="mt-6 flex items-start gap-3 rounded-xl bg-leaf/10 p-4 text-sm leading-relaxed text-forest">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-leaf-dark" />
                {t('contact.sent')}
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label htmlFor="c-name" className="field-label">{t('contact.name')}</label>
                  <input id="c-name" name="name" type="text" required className="field-input" />
                </div>
                <div>
                  <label htmlFor="c-email" className="field-label">{t('contact.email')}</label>
                  <input id="c-email" name="email" type="email" required className="field-input" />
                </div>
                <div>
                  <label htmlFor="c-message" className="field-label">{t('contact.message')}</label>
                  <textarea id="c-message" name="message" rows={5} required className="field-input resize-none" />
                </div>
                <button type="submit" className="btn-primary w-full sm:w-auto">
                  <Send className="h-4 w-4" />
                  {t('contact.send')}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
