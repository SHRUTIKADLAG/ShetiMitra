import { useState } from 'react';
import type { FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Sprout, Info } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Login() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <AuthShell>
      <h1 className="font-display text-2xl font-semibold text-forest">{t('auth.loginTitle')}</h1>
      <p className="mt-2 text-sm text-ink-soft">{t('auth.loginSubtitle')}</p>
      <form onSubmit={handleSubmit} className="mt-7 space-y-4">
        <div>
          <label htmlFor="l-email" className="field-label">{t('auth.email')}</label>
          <input id="l-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="field-input" />
        </div>
        <div>
          <label htmlFor="l-pass" className="field-label">{t('auth.password')}</label>
          <input id="l-pass" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="field-input" />
        </div>
        <div className="flex justify-end">
          <Link to="/login" className="text-sm font-medium text-primary hover:underline">{t('auth.forgot')}</Link>
        </div>
        <button type="submit" className="btn-primary w-full">{t('auth.signingIn')}</button>
      </form>
      <p className="mt-5 flex items-start gap-2 rounded-xl bg-primary/5 p-3.5 text-xs leading-relaxed text-ink-soft">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        {t('auth.comingSoon')}
      </p>
      <p className="mt-5 text-center text-sm text-ink-soft">
        {t('auth.noAccount')}{' '}
        <Link to="/register" className="font-semibold text-primary hover:underline">{t('nav.register')}</Link>
      </p>
    </AuthShell>
  );
}

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4 py-14">
      <div className="w-full max-w-md rounded-3xl border border-forest/10 bg-white p-8 shadow-card sm:p-10">
        <div className="mb-6 flex justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest text-leaf">
            <Sprout className="h-7 w-7" strokeWidth={2} />
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}
