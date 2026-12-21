import { Sprout, LineChart, CalendarCheck, Droplets, Flame, ShieldAlert, Wheat, Store, IndianRupee, CheckCircle2, Info } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { Link } from 'react-router-dom';

interface ModuleInfo {
  icon: LucideIcon;
  title: string;
  desc: string;
  stage: number;
  points: string[];
}

export default function Features() {
  const { t } = useLanguage();

  const modules: ModuleInfo[] = [
    {
      icon: Sprout,
      title: t('features.soil.title'),
      desc: t('features.soil.desc'),
      stage: 3,
      points: ['Soil type library', 'Testing guidance', 'Land preparation checklist', 'Farm area calculator'],
    },
    {
      icon: LineChart,
      title: t('features.advisor.title'),
      desc: t('features.advisor.desc'),
      stage: 3,
      points: ['District-wise crop rules', 'Soil & water matching', 'Transparent reasons', 'Saveable crop plans'],
    },
    {
      icon: CalendarCheck,
      title: t('features.calendar.title'),
      desc: t('features.calendar.desc'),
      stage: 4,
      points: ['Add / edit / delete tasks', 'Planned dates', 'Mark completed', 'Upcoming view'],
    },
    {
      icon: Droplets,
      title: t('features.irrigation.title'),
      desc: t('features.irrigation.desc'),
      stage: 4,
      points: ['Drip & sprinkler guidance', 'Mulching tips', 'Water conservation', 'Method comparison'],
    },
    {
      icon: Flame,
      title: t('features.fertilizer.title'),
      desc: t('features.fertilizer.desc'),
      stage: 4,
      points: ['Verified application rates', 'Area unit conversion', 'Calculation history', 'Farmer-entered rates'],
    },
    {
      icon: ShieldAlert,
      title: t('features.protection.title'),
      desc: t('features.protection.desc'),
      stage: 5,
      points: ['Pest & disease library', 'Symptoms & prevention', 'IPM guidance', 'Safe handling'],
    },
    {
      icon: Wheat,
      title: t('features.harvest.title'),
      desc: t('features.harvest.desc'),
      stage: 5,
      points: ['Maturity guidance', 'Harvest checklist', 'Storage & grading', 'Transport advice'],
    },
    {
      icon: Store,
      title: t('features.market.title'),
      desc: t('features.market.desc'),
      stage: 5,
      points: ['Crop & market selection', 'Sample price data', 'Source & date tracking', 'Selling guidance'],
    },
    {
      icon: IndianRupee,
      title: t('features.finance.title'),
      desc: t('features.finance.desc'),
      stage: 6,
      points: ['Seed-to-sale expenses', 'Profit / loss estimate', 'Cost per unit', 'Expense history'],
    },
  ];

  return (
    <div className="py-16">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label">{t('appName')}</span>
          <h1 className="mt-4 font-display text-3xl font-semibold text-forest sm:text-4xl">{t('sections.featuresTitle')}</h1>
          <p className="mt-4 text-ink-soft">{t('sections.featuresSubtitle')}</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <article key={m.title} className="card flex flex-col p-6 transition-shadow duration-300 hover:shadow-cardHover">
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <m.icon className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <span className="rounded-full bg-leaf/15 px-2.5 py-1 text-[11px] font-semibold text-leaf-dark">
                  Stage {m.stage}
                </span>
              </div>
              <h2 className="mt-4 text-lg font-semibold text-forest">{m.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{m.desc}</p>
              <ul className="mt-4 space-y-1.5">
                {m.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm text-ink-soft">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf-dark" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}

          <div className="card flex flex-col justify-center border-dashed border-primary/30 bg-primary/5 p-6">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <Info className="h-6 w-6" />
            </span>
            <h2 className="mt-4 text-lg font-semibold text-forest">{t('about.missionTitle')}</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {t('footer.disclaimer')}
            </p>
            <Link to="/about" className="btn-secondary mt-5 self-start">
              {t('common.learnMore')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
