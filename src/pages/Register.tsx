import { Link } from 'react-router-dom';
import { Sprout, Info } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { AuthShell } from './Login';

export default function Register() {
  const { t } = useLanguage();

  const fields = [
    { id: 'r-name', label: t('contact.name'), type: 'text' },
    { id: 'r-email', label: t('auth.email'), type: 'email' },
    { id: 'r-phone', label: 'Phone number', type: 'tel' },
    { id: 'r-district', label: 'District', type: 'text' },
    { id: 'r-village', label: 'Village', type: 'text' },
    { id: 'r-pass', label: t('auth.password'), type: 'password' },
  ];

  return (
    <AuthShell>
      <h1 className="font-display text-2xl font-semibold text-forest">{t('auth.registerTitle')}</h1>
      <p className="mt-2 text-sm text-ink-soft">{t('auth.registerSubtitle')}</p>
      <form onSubmit={(e) => e.preventDefault()} className="mt-7 space-y-4">
        {fields.map((f) => (
          <div key={f.id}>
            <label htmlFor={f.id} className="field-label">{f.label}</label>
            <input id={f.id} type={f.type} className="field-input" />
          </div>
        ))}
        <div>
          <label htmlFor="r-lang" className="field-label">{t('common.language')}</label>
          <select id="r-lang" className="field-input">
            <option>मराठी (Marathi)</option>
            <option>English</option>
          </select>
        </div>
        <button type="submit" className="btn-primary w-full">{t('nav.register')}</button>
      </form>
      <p className="mt-5 flex items-start gap-2 rounded-xl bg-primary/5 p-3.5 text-xs leading-relaxed text-ink-soft">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        {t('auth.comingSoon')}
      </p>
      <p className="mt-5 text-center text-sm text-ink-soft">
        {t('auth.haveAccount')}{' '}
        <Link to="/login" className="font-semibold text-primary hover:underline">{t('nav.login')}</Link>
      </p>
    </AuthShell>
  );
}
