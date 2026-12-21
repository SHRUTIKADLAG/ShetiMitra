import { Link } from 'react-router-dom';
import { Sprout, ShieldCheck, HeartHandshake } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-forest text-cream">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
              <Sprout className="h-5 w-5 text-leaf" strokeWidth={2.2} />
            </span>
            <div>
              <p className="font-display text-lg font-semibold text-white">{t('appName')}</p>
              <p className="text-xs text-cream/70">शेतीमित्र</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/80">{t('footer.about')}</p>
          <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-cream/60">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
            {t('footer.disclaimer')}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-leaf">{t('footer.product')}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/features" className="text-cream/80 transition-colors hover:text-white">{t('nav.features')}</Link></li>
            <li><Link to="/about" className="text-cream/80 transition-colors hover:text-white">{t('nav.about')}</Link></li>
            <li><Link to="/register" className="text-cream/80 transition-colors hover:text-white">{t('nav.register')}</Link></li>
            <li><Link to="/login" className="text-cream/80 transition-colors hover:text-white">{t('nav.login')}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-leaf">{t('footer.support')}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link to="/contact" className="text-cream/80 transition-colors hover:text-white">{t('nav.contact')}</Link></li>
            <li><span className="text-cream/60">{t('footer.faq')}</span></li>
            <li><span className="text-cream/60">{t('footer.help')}</span></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-leaf">{t('footer.legal')}</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><span className="text-cream/60">{t('footer.privacy')}</span></li>
            <li><span className="text-cream/60">{t('footer.terms')}</span></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-cream/60 sm:flex-row">
          <p>© {year} {t('appName')}. {t('footer.rights')}</p>
          <p className="flex items-center gap-1.5">
            <HeartHandshake className="h-3.5 w-3.5 text-leaf" />
            {t('tagline')}
          </p>
        </div>
      </div>
    </footer>
  );
}
