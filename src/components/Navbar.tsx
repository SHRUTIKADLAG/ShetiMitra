import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Sprout, Globe, LayoutDashboard } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import type { TranslationKey } from '@/i18n/translations';

const publicLinks: { to: string; key: TranslationKey }[] = [
  { to: '/', key: 'nav.home' },
  { to: '/features', key: 'nav.features' },
  { to: '/about', key: 'nav.about' },
  { to: '/contact', key: 'nav.contact' },
];

export default function Navbar() {
  const { t, lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 ${
      isActive ? 'bg-forest/8 text-forest' : 'text-ink-soft hover:bg-forest/5 hover:text-forest'
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled ? 'border-forest/10 bg-white/95 shadow-sm backdrop-blur' : 'border-transparent bg-cream/95 backdrop-blur'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between gap-4" aria-label="Main">
        <Link to="/" className="flex items-center gap-2.5" aria-label="ShetiMitra home">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-leaf shadow-card">
            <Sprout className="h-5.5 w-5.5" strokeWidth={2.2} />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-semibold text-forest">{t('appName')}</span>
            <span className="block text-[10px] font-medium uppercase tracking-wider text-ink-muted">
              शेतीमित्र
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {publicLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {t(l.key)}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'mr' : 'en')}
            className="flex items-center gap-1.5 rounded-lg border border-forest/15 px-3 py-2 text-sm font-medium text-ink-soft transition-colors hover:border-primary hover:text-forest"
            aria-label="Switch language"
          >
            <Globe className="h-4 w-4" />
            {lang === 'en' ? 'मराठी' : 'English'}
          </button>
          <Link to="/login" className="btn-ghost">
            {t('nav.login')}
          </Link>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 rounded-lg bg-forest px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-forest-light active:scale-[0.98]"
          >
            <LayoutDashboard className="h-4 w-4" />
            {t('nav.register')}
          </Link>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-forest transition-colors hover:bg-forest/5 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-forest/10 bg-white px-4 pb-6 pt-3 shadow-card md:hidden animate-fade-in">
          <div className="flex flex-col gap-1">
            {publicLinks.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass}>
                {t(l.key)}
              </NavLink>
            ))}
            <div className="my-2 h-px bg-forest/10" />
            <Link to="/login" className="btn-secondary w-full">
              {t('nav.login')}
            </Link>
            <Link to="/register" className="btn-primary mt-2 w-full">
              {t('nav.register')}
            </Link>
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'mr' : 'en')}
              className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-forest/15 px-4 py-3 text-sm font-medium text-ink-soft"
            >
              <Globe className="h-4 w-4" />
              {lang === 'en' ? 'मराठी मध्ये बघा' : 'View in English'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
