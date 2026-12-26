import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  ASSETS,
  AVAILABLE_CROPS,
  AVAILABLE_MANDIS,
  I18N,
  PROFILE_DISTRICTS,
  type FarmerProfileData,
  type Language,
} from '../data/smartKisanData';

interface FarmerProfileProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  profile: FarmerProfileData;
  onUpdateProfile: (patch: Partial<FarmerProfileData>) => void;
  onToggleFavoriteCrop: (crop: string) => void;
  onToggleFavoriteMandi: (mandi: string) => void;
}

const LANG_BUTTONS: Array<{ code: Language; label: string }> = [
  { code: 'mr', label: 'मराठी' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'en', label: 'English' },
];

export function FarmerProfile({
  lang,
  onChangeLang,
  profile,
  onUpdateProfile,
  onToggleFavoriteCrop,
  onToggleFavoriteMandi,
}: FarmerProfileProps) {
  const t = I18N[lang];

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {/* Farmer Identity Card */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg flex items-center gap-gutter-md">
          <ImageWithFallback
            src={ASSETS.farmerAvatar}
            alt={`${profile.name} portrait`}
            fallbackIcon="person"
            className="w-16 h-16 rounded-full object-cover border border-light-outline-variant shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h1 className="font-headline text-headline-md text-light-on-surface truncate">
              {profile.name}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant truncate">
              {profile.village}, {profile.district} • {profile.acres} Acres
            </p>
            <span className="inline-flex items-center gap-gutter-xs mt-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-sunlight text-on-sunlight font-label text-label-sm whitespace-nowrap">
              Firebase Demo Profile
            </span>
          </div>
        </section>

        {/* Language Settings */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <h2 className="font-title text-title-md text-light-on-surface">{t.langTitle}</h2>
          <div className="grid grid-cols-3 gap-gutter-sm">
            {LANG_BUTTONS.map((btn) => {
              const active = lang === btn.code;
              return (
                <button
                  key={btn.code}
                  type="button"
                  onClick={() => onChangeLang(btn.code)}
                  aria-pressed={active}
                  className={`min-h-[48px] px-gutter-sm rounded-md border border-light-outline-variant font-label text-label-lg whitespace-nowrap transition-colors duration-state-change cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface hover:bg-sunlight'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </section>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-start">
        {/* Village & District Selection */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-md text-light-on-surface">{t.locTitle}</h2>
          <div className="grid grid-cols-2 gap-gutter-sm">
            <label className="flex flex-col gap-gutter-xs col-span-2 sm:col-span-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {t.nameLbl}
              </span>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => onUpdateProfile({ name: e.target.value })}
                className="min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs col-span-2 sm:col-span-1">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {t.acresLbl}
              </span>
              <input
                type="text"
                inputMode="decimal"
                value={profile.acres}
                onChange={(e) => onUpdateProfile({ acres: e.target.value })}
                className="min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface tabular-nums"
              />
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {t.districtLbl}
              </span>
              <select
                value={profile.district}
                onChange={(e) => onUpdateProfile({ district: e.target.value })}
                className="min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface cursor-pointer"
              >
                {PROFILE_DISTRICTS.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                {t.villageLbl}
              </span>
              <input
                type="text"
                value={profile.village}
                onChange={(e) => onUpdateProfile({ village: e.target.value })}
                className="min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface"
              />
            </label>
          </div>
        </section>

        {/* Saved Favourite Crops & Mandis */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <div>
            <h2 className="font-title text-title-md text-light-on-surface">{t.favTitle}</h2>
            <p className="font-body text-body-md text-light-on-surface-variant mt-gutter-xs">
              {t.favHint}
            </p>
          </div>

          <div className="flex flex-wrap gap-gutter-xs">
            {AVAILABLE_CROPS.map((cropName) => {
              const selected = profile.favoriteCrops.includes(cropName);
              return (
                <button
                  key={cropName}
                  type="button"
                  onClick={() => onToggleFavoriteCrop(cropName)}
                  aria-pressed={selected}
                  className={`px-gutter-md py-gutter-xs min-h-[36px] rounded-full font-label text-label-sm border transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-light-surface-container text-light-primary border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {cropName}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
            {AVAILABLE_MANDIS.map((mandiName) => {
              const selected = profile.favoriteMandis.includes(mandiName);
              return (
                <button
                  key={mandiName}
                  type="button"
                  onClick={() => onToggleFavoriteMandi(mandiName)}
                  aria-pressed={selected}
                  className={`px-gutter-md py-gutter-xs min-h-[36px] rounded-full font-label text-label-sm border transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                    selected
                      ? 'bg-sunlight text-on-sunlight border-light-secondary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {mandiName}
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Contact Agricultural Experts */}
      <section className="bg-sunlight text-on-sunlight border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h2 className="font-title text-title-md">{t.expertTitle}</h2>
          <p className="font-body text-body-md">{t.expertSub}</p>
        </div>
        <a
          href="tel:18001801551"
          className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-lg rounded-md bg-light-primary text-light-on-primary font-label text-label-lg shrink-0 whitespace-nowrap hover:bg-light-primary-container transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            call
          </span>
          <span className="tabular-nums">1800-180-1551</span>
        </a>
      </section>
    </div>
  );
}
