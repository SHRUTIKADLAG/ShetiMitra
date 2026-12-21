import { Sprout, Target, ShieldCheck, Leaf, Award, Users } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { SectionHeading } from '@/components/homeSections';
import { images } from '@/data/images';

export default function About() {
  const { t } = useLanguage();

  const values = [
    { icon: Award, title: t('about.value1Title'), desc: t('about.value1Desc') },
    { icon: Users, title: t('about.value2Title'), desc: t('about.value2Desc') },
    { icon: ShieldCheck, title: t('about.value3Title'), desc: t('about.value3Desc') },
  ];

  return (
    <div className="py-16">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <span className="section-label"><Sprout className="h-3.5 w-3.5" />{t('appName')}</span>
          <h1 className="mt-4 font-display text-3xl font-semibold text-forest sm:text-4xl">{t('about.title')}</h1>
          <p className="mt-3 text-ink-soft">{t('about.subtitle')}</p>
        </div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl shadow-card">
            <img
              src={images.cultivating}
              alt="Two farmers cultivating land on a sunny day"
              className="h-80 w-full object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <p className="leading-relaxed text-ink-soft">{t('about.p1')}</p>
            <p className="mt-4 leading-relaxed text-ink-soft">{t('about.p2')}</p>
            <div className="mt-6 rounded-2xl border-l-4 border-primary bg-white p-5 shadow-card">
              <p className="flex items-center gap-2 font-display font-semibold text-forest">
                <Target className="h-4 w-4 text-primary" />
                {t('about.missionTitle')}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t('about.missionText')}</p>
            </div>
          </div>
        </div>

        <div className="mt-20">
          <SectionHeading titleKey="about.valuesTitle" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="card p-6 transition-shadow hover:shadow-cardHover">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-leaf/15 text-leaf-dark">
                  <v.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-forest">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2">
          <figure className="group relative overflow-hidden rounded-2xl shadow-card">
            <img src={images.womenHarvest} alt="Indian women harvesting in green fields" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
          </figure>
          <figure className="group relative overflow-hidden rounded-2xl shadow-card">
            <img src={images.cropInspect} alt="Farmer inspecting crop growth using a smartphone" className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
          </figure>
        </div>

        <p className="mt-10 flex items-center justify-center gap-2 text-center text-sm text-ink-muted">
          <Leaf className="h-4 w-4 text-leaf-dark" />
          {t('tagline')}
        </p>
      </div>
    </div>
  );
}
