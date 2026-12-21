import { Link } from 'react-router-dom';
import { ArrowRight, Sprout, Droplets, Calculator, CalendarCheck, ShieldAlert, Wheat, Store, Landmark, IndianRupee, LineChart, Flame } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import type { TranslationKey } from '@/i18n/translations';
import { districtGallery } from '@/data/gallery';
import { images } from '@/data/images';

interface FeatureDef {
  icon: LucideIcon;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}

const features: FeatureDef[] = [
  { icon: Sprout, titleKey: 'features.soil.title', descKey: 'features.soil.desc' },
  { icon: LineChart, titleKey: 'features.advisor.title', descKey: 'features.advisor.desc' },
  { icon: CalendarCheck, titleKey: 'features.calendar.title', descKey: 'features.calendar.desc' },
  { icon: Droplets, titleKey: 'features.irrigation.title', descKey: 'features.irrigation.desc' },
  { icon: Flame, titleKey: 'features.fertilizer.title', descKey: 'features.fertilizer.desc' },
  { icon: ShieldAlert, titleKey: 'features.protection.title', descKey: 'features.protection.desc' },
  { icon: Wheat, titleKey: 'features.harvest.title', descKey: 'features.harvest.desc' },
  { icon: Store, titleKey: 'features.market.title', descKey: 'features.market.desc' },
  { icon: IndianRupee, titleKey: 'features.finance.title', descKey: 'features.finance.desc' },
];

export function Hero() {
  const { t } = useLanguage();
  return (
    <section className="relative overflow-hidden bg-forest">
      <div className="absolute inset-0">
        <img
          src={images.heroFarmers}
          alt="Indian women farmers harvesting rice in a paddy field"
          className="h-full w-full object-cover opacity-40"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest via-forest/85 to-forest/40" />
      </div>

      <div className="container-page relative py-24 sm:py-28 lg:py-36">
        <div className="max-w-2xl animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-leaf-light ring-1 ring-white/20 backdrop-blur">
            <Landmark className="h-3.5 w-3.5" />
            {t('hero.badge')}
          </p>
          <h1 className="mt-6 font-display text-4xl font-semibold text-white sm:text-5xl lg:text-6xl">
            {t('hero.title1')}
            <span className="mt-1 block text-leaf-light">{t('hero.title2')}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/90 sm:text-lg">
            {t('hero.subtitle')}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/register" className="btn-primary shadow-lg shadow-black/20">
              {t('hero.ctaPrimary')}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/features"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white/10 px-6 py-3 text-sm font-semibold text-white ring-1 ring-white/30 backdrop-blur transition-all hover:bg-white/20 active:scale-[0.98]"
            >
              <Calculator className="h-4 w-4" />
              {t('hero.ctaSecondary')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StatsBar() {
  const { t } = useLanguage();
  const stats: { value: string; label: TranslationKey }[] = [
    { value: '10,000+', label: 'hero.statFarms' },
    { value: '25+', label: 'hero.statCrops' },
    { value: '36', label: 'hero.statDistricts' },
    { value: '9', label: 'hero.statTools' },
  ];
  return (
    <section className="border-b border-forest/10 bg-white">
      <div className="container-page grid grid-cols-2 gap-6 py-10 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="font-display text-3xl font-semibold text-primary sm:text-4xl">{s.value}</p>
            <p className="mt-1 text-xs font-medium text-ink-muted sm:text-sm">{t(s.label)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HowItWorks() {
  const { t } = useLanguage();
  const steps: { step: string; titleKey: TranslationKey; descKey: TranslationKey }[] = [
    { step: '1', titleKey: 'how.step1Title', descKey: 'how.step1Desc' },
    { step: '2', titleKey: 'how.step2Title', descKey: 'how.step2Desc' },
    { step: '3', titleKey: 'how.step3Title', descKey: 'how.step3Desc' },
  ];
  return (
    <section className="py-20">
      <div className="container-page">
        <SectionHeading titleKey="sections.howTitle" subtitleKey="sections.howSubtitle" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="card relative overflow-hidden p-7 transition-shadow duration-300 hover:shadow-cardHover">
              <span className="font-display text-5xl font-semibold text-primary/15">{s.step}</span>
              <h3 className="mt-3 text-lg font-semibold text-forest">{t(s.titleKey)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t(s.descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({
  titleKey,
  subtitleKey,
}: {
  titleKey: TranslationKey;
  subtitleKey?: TranslationKey;
}) {
  const { t } = useLanguage();
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="section-label">
        <Sprout className="h-3.5 w-3.5" />
        {t('appName')}
      </span>
      <h2 className="mt-4 font-display text-3xl font-semibold text-forest sm:text-4xl">{t(titleKey)}</h2>
      {subtitleKey && <p className="mt-4 text-base leading-relaxed text-ink-soft">{t(subtitleKey)}</p>}
    </div>
  );
}

export function FeatureGrid() {
  const { t } = useLanguage();
  return (
    <section className="bg-white py-20">
      <div className="container-page">
        <SectionHeading titleKey="sections.featuresTitle" subtitleKey="sections.featuresSubtitle" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Link
              key={f.titleKey}
              to="/features"
              className="card group p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-cardHover"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <f.icon className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <h3 className="mt-4 text-base font-semibold text-forest">{t(f.titleKey)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t(f.descKey)}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {t('features.explore')}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function DistrictGallery() {
  const { t, lang } = useLanguage();
  return (
    <section className="py-20">
      <div className="container-page">
        <SectionHeading titleKey="sections.cropsTitle" subtitleKey="sections.cropsSubtitle" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {districtGallery.map((d) => (
            <figure key={`${d.name}-${d.crop}`} className="group relative overflow-hidden rounded-2xl shadow-card">
              <img
                src={d.url}
                alt={d.alt}
                loading="lazy"
                className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/20 to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-display text-lg font-semibold text-white">
                  {lang === 'mr' ? d.nameMr : d.name}
                </p>
                <p className="text-sm text-leaf-light">{lang === 'mr' ? d.cropMr : d.crop}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ClosingCta() {
  const { t } = useLanguage();
  return (
    <section className="pb-20">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-forest px-8 py-14 text-center sm:px-14">
          <img
            src={images.mandi}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-20"
            loading="lazy"
          />
          <div className="relative">
            <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">{t('sections.ctaTitle')}</h2>
            <p className="mx-auto mt-4 max-w-xl text-cream/85">{t('sections.ctaSubtitle')}</p>
            <Link to="/register" className="btn-primary mt-8 shadow-lg shadow-black/20">
              {t('sections.ctaButton')}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
