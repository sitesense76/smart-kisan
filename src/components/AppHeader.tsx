import { I18N, type Language, type ScreenId } from '../data/smartKisanData';

interface AppHeaderProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  locationLabel: string;
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
  onAlertsClick: () => void;
  hasUnreadAlerts: boolean;
}

const LANG_OPTIONS: Array<{ code: Language; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिं' },
  { code: 'mr', label: 'मरा' },
];

const NAV_ITEMS: Array<{ id: ScreenId; icon: string; key: 'navHome' | 'navMandi' | 'navDoctor' | 'navGuide' | 'navProfile' }> = [
  { id: 'home', icon: 'home', key: 'navHome' },
  { id: 'mandi', icon: 'storefront', key: 'navMandi' },
  { id: 'doctor', icon: 'psychiatry', key: 'navDoctor' },
  { id: 'guide', icon: 'menu_book', key: 'navGuide' },
  { id: 'profile', icon: 'person', key: 'navProfile' },
];

export function AppHeader({
  lang,
  onChangeLang,
  locationLabel,
  activeScreen,
  onNavigate,
  onAlertsClick,
  hasUnreadAlerts,
}: AppHeaderProps) {
  const t = I18N[lang];

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-md md:max-w-5xl mx-auto px-page-margin md:px-gutter-xl py-gutter-md flex items-center justify-between gap-gutter-sm md:gap-gutter-lg">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-gutter-sm min-w-0 text-left cursor-pointer"
        >
          <div className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined filled text-headline-md" aria-hidden="true">
              eco
            </span>
          </div>
          <div className="min-w-0">
            <p className="font-headline text-title-md text-light-on-surface leading-tight whitespace-nowrap">
              {t.brand}
            </p>
            <p className="font-body text-label-sm text-light-on-surface-variant truncate max-w-[140px] sm:max-w-[200px]">
              {locationLabel}
            </p>
          </div>
        </button>

        {/* Desktop Inline Navigation */}
        <nav aria-label="Desktop primary navigation" className="hidden md:flex items-center gap-gutter-xs">
          {NAV_ITEMS.map((item) => {
            const active = activeScreen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                  active
                    ? 'bg-light-surface-container text-light-primary'
                    : 'text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low'
                }`}
              >
                <span className={`material-symbols-outlined text-title-md ${active ? 'filled' : ''}`} aria-hidden="true">
                  {item.icon}
                </span>
                <span>{t[item.key]}</span>
              </button>
            );
          })}
        </nav>

        {/* Language Switcher + Alerts */}
        <div className="flex items-center gap-gutter-xs shrink-0">
          <div
            className="inline-flex items-center rounded-full bg-light-surface-container p-gutter-xs border border-light-outline-variant"
            role="group"
            aria-label="Language selector"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onChangeLang(opt.code)}
                  aria-pressed={active}
                  className={`px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={onAlertsClick}
            aria-label="Farming alerts"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-primary hover:bg-light-surface-container transition-colors duration-state-change cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              notifications
            </span>
            {hasUnreadAlerts && (
              <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-light-error" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
