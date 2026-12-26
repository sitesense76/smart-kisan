import { useState } from 'react';
import {
  CROP_GUIDES,
  GOVT_SCHEMES,
  I18N,
  SOIL_ADJUSTMENTS,
  type GuideCropKey,
  type GuideTab,
  type Language,
  type SoilKey,
} from '../data/smartKisanData';

interface FarmingGuideProps {
  lang: Language;
  activeTab: GuideTab;
  onChangeTab: (tab: GuideTab) => void;
}

const CROP_LABELS: Record<GuideCropKey, { option: string; short: string }> = {
  onion: { option: 'Onion (Rabi)', short: 'Onion' },
  soybean: { option: 'Soybean (Kharif)', short: 'Soybean' },
  sugarcane: { option: 'Sugarcane', short: 'Sugarcane' },
};

const SOIL_LABELS: Record<SoilKey, string> = {
  black: 'Black Cotton (Regur)',
  loamy: 'Medium Loamy',
  red: 'Red Laterite',
};

export function FarmingGuide({ lang, activeTab, onChangeTab }: FarmingGuideProps) {
  const t = I18N[lang];
  const [crop, setCrop] = useState<GuideCropKey>('onion');
  const [soil, setSoil] = useState<SoilKey>('black');

  const guide = CROP_GUIDES[crop][lang];
  const soilNote = SOIL_ADJUSTMENTS[soil][lang];

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Header */}
      <section className="flex items-start justify-between gap-gutter-sm">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            {t.guidePageTitle}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">{t.guidePageSub}</p>
        </div>
      </section>

      {/* Horizontal Segmented Tabs */}
      <div className="flex flex-col gap-gutter-lg">
        <div
          role="tablist"
          aria-label="Guide sections"
          className="grid grid-cols-2 max-w-md p-gutter-xs rounded-md bg-light-surface-container border border-light-outline-variant"
        >
          <button
            role="tab"
            type="button"
            id="tab-fertilizer"
            aria-selected={activeTab === 'fertilizer'}
            aria-controls="panel-fertilizer"
            onClick={() => onChangeTab('fertilizer')}
            className={`min-h-[44px] px-gutter-md py-gutter-xs rounded-sm font-label text-label-lg whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
              activeTab === 'fertilizer'
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            {t.tabFert}
          </button>
          <button
            role="tab"
            type="button"
            id="tab-schemes"
            aria-selected={activeTab === 'schemes'}
            aria-controls="panel-schemes"
            onClick={() => onChangeTab('schemes')}
            className={`min-h-[44px] px-gutter-md py-gutter-xs rounded-sm font-label text-label-lg whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
              activeTab === 'schemes'
                ? 'bg-light-primary text-light-on-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            {t.tabSchemes}
          </button>
        </div>

        {/* Panel 1: Fertilizer & Crop Guide */}
        {activeTab === 'fertilizer' && (
          <div
            role="tabpanel"
            id="panel-fertilizer"
            aria-labelledby="tab-fertilizer"
            className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-start"
          >
            <div className="flex flex-col gap-gutter-md">
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg grid grid-cols-2 gap-gutter-sm">
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-surface">
                    {t.cropLbl}
                  </span>
                  <select
                    value={crop}
                    onChange={(e) => setCrop(e.target.value as GuideCropKey)}
                    className="min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface cursor-pointer"
                  >
                    <option value="onion">{CROP_LABELS.onion.option}</option>
                    <option value="soybean">{CROP_LABELS.soybean.option}</option>
                    <option value="sugarcane">{CROP_LABELS.sugarcane.option}</option>
                  </select>
                </label>
                <label className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-on-surface">
                    {t.soilLbl}
                  </span>
                  <select
                    value={soil}
                    onChange={(e) => setSoil(e.target.value as SoilKey)}
                    className="min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface cursor-pointer"
                  >
                    <option value="black">{SOIL_LABELS.black}</option>
                    <option value="loamy">{SOIL_LABELS.loamy}</option>
                    <option value="red">{SOIL_LABELS.red}</option>
                  </select>
                </label>
              </div>

              <article className="bg-sunlight text-on-sunlight border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                  <h2 className="font-headline text-headline-md">
                    {CROP_LABELS[crop].short} • {SOIL_LABELS[soil]}
                  </h2>
                  <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-lowest text-light-primary font-label text-label-sm whitespace-nowrap">
                    {t.perAcre}
                  </span>
                </div>
                <p className="font-mono text-mono-md text-light-primary tabular-nums">{guide.npk}</p>
                <p className="font-body text-body-md">{guide.fert}</p>
                <p className="font-body text-body-md pt-gutter-xs border-t border-light-outline-variant/60">
                  {soilNote}
                </p>
              </article>
            </div>

            <article className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
              <h3 className="font-title text-title-md text-light-on-surface">{t.stagesTitle}</h3>
              <ul className="flex flex-col gap-gutter-sm">
                {guide.stages.map((stage) => (
                  <li
                    key={stage}
                    className="p-gutter-sm rounded-md bg-light-surface-container-low font-body text-body-md text-light-on-surface"
                  >
                    {stage}
                  </li>
                ))}
              </ul>
              <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                <div className="p-gutter-sm rounded-md bg-light-surface-container-low">
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    {t.sowingLbl}
                  </p>
                  <p className="font-title text-title-md text-light-on-surface">{guide.sowing}</p>
                </div>
                <div className="p-gutter-sm rounded-md bg-light-surface-container-low">
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    {t.harvestLbl}
                  </p>
                  <p className="font-title text-title-md text-light-on-surface">{guide.harvest}</p>
                </div>
              </div>
            </article>
          </div>
        )}

        {/* Panel 2: Government Schemes */}
        {activeTab === 'schemes' && (
          <div
            role="tabpanel"
            id="panel-schemes"
            aria-labelledby="tab-schemes"
            className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md"
          >
            {GOVT_SCHEMES.map((scheme) => (
              <article
                key={scheme.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <header className="flex items-start justify-between gap-gutter-sm">
                  <div>
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {scheme.title}
                    </h3>
                    <p className="font-body text-body-md text-light-primary font-semibold">
                      {scheme.highlight[lang]}
                    </p>
                  </div>
                  <span
                    className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm shrink-0 whitespace-nowrap ${
                      scheme.tagVariant === 'primary'
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-sunlight text-on-sunlight'
                    }`}
                  >
                    {scheme.tag[lang]}
                  </span>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant flex-1">
                  {scheme.eligibility[lang]}
                </p>
                <footer className="pt-gutter-xs flex justify-end">
                  <a
                    href={scheme.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline whitespace-nowrap"
                  >
                    <span>{scheme.linkLabel}</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      open_in_new
                    </span>
                  </a>
                </footer>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
