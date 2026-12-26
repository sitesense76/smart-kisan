import { useState, type RefObject } from 'react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  ASSETS,
  FORECAST_DAYS,
  I18N,
  type FarmerProfileData,
  type GuideTab,
  type Language,
  type ScreenId,
} from '../data/smartKisanData';

interface HomeDashboardProps {
  lang: Language;
  profile: FarmerProfileData;
  tipsSectionRef: RefObject<HTMLElement | null>;
  onOpenVoice: () => void;
  onNavigate: (screen: ScreenId, options?: { guideTab?: GuideTab }) => void;
}

export function HomeDashboard({
  lang,
  profile,
  tipsSectionRef,
  onOpenVoice,
  onNavigate,
}: HomeDashboardProps) {
  const t = I18N[lang];
  const [showForecast, setShowForecast] = useState(true);

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Top Split Row on Desktop: Hero Banner + Weather Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {/* Welcome Hero Banner */}
        <section className="relative overflow-hidden rounded-xl border border-light-outline-variant bg-light-primary text-light-on-primary min-h-[144px] md:min-h-[220px] flex flex-col justify-between">
          <ImageWithFallback
            src={ASSETS.heroBanner}
            alt="Green farmland in Maharashtra at sunrise"
            fallbackIcon="landscape"
            fallbackBgClass="bg-light-primary-container text-light-on-primary/50"
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="relative z-10 p-gutter-lg md:p-gutter-xl flex-1 flex flex-col justify-between gap-gutter-lg">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-sunlight text-on-sunlight">
                <span className="font-label text-label-sm whitespace-nowrap">{t.demoBadge}</span>
              </span>
              <button
                type="button"
                onClick={onOpenVoice}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-primary min-h-[36px] hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer shrink-0 whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  mic
                </span>
                <span className="font-label text-label-sm">{t.voiceBtn}</span>
              </button>
            </div>
            <div>
              <h1 className="font-headline text-headline-lg md:text-display-lg-mobile text-light-on-primary text-balance">
                {t.welcomeTitle}
              </h1>
              <p className="font-body text-body-md text-light-on-primary mt-gutter-xs">
                {t.welcomeSub(profile.name)}
              </p>
            </div>
          </div>
        </section>

        {/* Weather & Temperature Card (Expandable Forecast) */}
        <section className="bg-sunlight text-on-sunlight rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-start justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-md min-w-0">
              <div className="w-12 h-12 rounded-lg bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined filled text-headline-lg" aria-hidden="true">
                  partly_cloudy_day
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex items-baseline gap-gutter-sm flex-wrap">
                  <span className="font-headline text-display-lg-mobile tabular-nums text-on-sunlight">
                    29°C
                  </span>
                  <span className="font-label text-label-sm text-on-sunlight">{t.weatherCond}</span>
                </div>
                <p className="font-body text-body-md text-on-sunlight truncate">
                  {t.weatherLoc(profile.district)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowForecast((prev) => !prev)}
              aria-expanded={showForecast}
              className="min-h-[40px] px-gutter-md rounded-md bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-label text-label-sm hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer shrink-0 whitespace-nowrap"
            >
              {showForecast ? t.hideForecastBtn : t.forecastBtn}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant">
            <div className="flex items-center gap-gutter-xs">
              <span className="material-symbols-outlined text-title-md text-on-sunlight" aria-hidden="true">
                water_drop
              </span>
              <div>
                <p className="font-label text-label-sm text-on-sunlight tabular-nums">62%</p>
                <p className="font-body text-label-sm text-on-sunlight">{t.humidity}</p>
              </div>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <span className="material-symbols-outlined text-title-md text-on-sunlight" aria-hidden="true">
                rainy
              </span>
              <div>
                <p className="font-label text-label-sm text-on-sunlight tabular-nums">20%</p>
                <p className="font-body text-label-sm text-on-sunlight">{t.rain}</p>
              </div>
            </div>
            <div className="flex items-center gap-gutter-xs">
              <span className="material-symbols-outlined text-title-md text-on-sunlight" aria-hidden="true">
                air
              </span>
              <div>
                <p className="font-label text-label-sm text-on-sunlight tabular-nums">14 km/h</p>
                <p className="font-body text-label-sm text-on-sunlight">{t.wind}</p>
              </div>
            </div>
          </div>

          {showForecast && (
            <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <div className="flex items-start gap-gutter-sm p-gutter-md rounded-md bg-light-error-container text-light-on-error-container">
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  warning
                </span>
                <p className="font-body text-body-md">{t.weatherAlert}</p>
              </div>
              <div className="grid grid-cols-4 gap-gutter-xs text-center">
                {FORECAST_DAYS.map((d) => (
                  <div
                    key={d.day}
                    className="p-gutter-xs rounded-md bg-light-surface-container-lowest text-light-on-surface"
                  >
                    <p className="font-label text-label-sm">{d.day}</p>
                    <span className={`material-symbols-outlined text-title-md ${d.color}`} aria-hidden="true">
                      {d.icon}
                    </span>
                    <p className="font-mono text-label-sm tabular-nums">{d.temp}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Middle Split Row on Desktop: Today's Mandi Prices + Quick Tools */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-start">
        {/* Today's Mandi Prices */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">{t.mandiHeading}</h2>
            <button
              type="button"
              onClick={() => onNavigate('mandi')}
              className="font-label text-label-lg text-light-primary hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              {t.seeAll}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('mandi')}
              className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
            >
              <div>
                <h3 className="font-title text-title-md text-light-on-surface">Red Onion (Kanda)</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Lasalgaon APMC • Sample
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-mono text-mono-md text-light-primary tabular-nums">₹2,450/qtl</p>
                <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  Min ₹1,950 • Max ₹2,780
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('mandi')}
              className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
            >
              <div>
                <h3 className="font-title text-title-md text-light-on-surface">Soybean (Yellow)</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Pune APMC • Sample
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="font-mono text-mono-md text-light-primary tabular-nums">₹4,680/qtl</p>
                <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  Min ₹4,350 • Max ₹4,890
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* Large Quick Action Tiles */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface">{t.quickTools}</h2>
          <div className="grid grid-cols-1 gap-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate('doctor')}
              className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex items-center gap-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
            >
              <div className="w-12 h-12 rounded-md bg-sunlight text-on-sunlight flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  psychiatry
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-title text-title-md text-light-on-surface">{t.toolDoctor}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {t.toolDoctorSub}
                </p>
              </div>
              <span
                className="material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0"
                aria-hidden="true"
              >
                chevron_right
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('guide', { guideTab: 'fertilizer' })}
              className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex items-center gap-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
            >
              <div className="w-12 h-12 rounded-md bg-light-surface-container text-light-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  compost
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-title text-title-md text-light-on-surface">{t.toolFert}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {t.toolFertSub}
                </p>
              </div>
              <span
                className="material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0"
                aria-hidden="true"
              >
                chevron_right
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('guide', { guideTab: 'schemes' })}
              className="w-full text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex items-center gap-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
            >
              <div className="w-12 h-12 rounded-md bg-light-surface-container text-light-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  account_balance
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-title text-title-md text-light-on-surface">{t.toolSchemes}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {t.toolSchemesSub}
                </p>
              </div>
              <span
                className="material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0"
                aria-hidden="true"
              >
                chevron_right
              </span>
            </button>
          </div>
        </section>
      </div>

      {/* Farming Tips & Notifications */}
      <section
        ref={tipsSectionRef}
        id="tips-section"
        className="bg-light-surface-container-low border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm scroll-mt-20"
      >
        <div className="flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
            lightbulb
          </span>
          <h2 className="font-title text-title-md text-light-on-surface">{t.tipsTitle}</h2>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-gutter-sm">
          <li className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
            <p className="font-label text-label-lg text-light-on-surface">{t.tip1Title}</p>
            <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs">
              {t.tip1Body}
            </p>
          </li>
          <li className="p-gutter-md rounded-md bg-light-surface-container-lowest border border-light-outline-variant">
            <p className="font-label text-label-lg text-light-on-surface">{t.tip2Title}</p>
            <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs">
              {t.tip2Body}
            </p>
          </li>
        </ul>
      </section>
    </div>
  );
}
