import { I18N, type Language, type ScreenId } from '../data/smartKisanData';

interface BottomNavProps {
  lang: Language;
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}

const NAV_ITEMS: Array<{ id: ScreenId; icon: string; key: 'navHome' | 'navMandi' | 'navDoctor' | 'navGuide' | 'navProfile' }> = [
  { id: 'home', icon: 'home', key: 'navHome' },
  { id: 'mandi', icon: 'storefront', key: 'navMandi' },
  { id: 'doctor', icon: 'psychiatry', key: 'navDoctor' },
  { id: 'guide', icon: 'menu_book', key: 'navGuide' },
  { id: 'profile', icon: 'person', key: 'navProfile' },
];

export function BottomNav({ lang, activeScreen, onNavigate }: BottomNavProps) {
  const t = I18N[lang];

  return (
    <nav
      aria-label="Primary navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-30 max-w-md mx-auto bg-light-surface-container-lowest border-t border-light-outline-variant grid grid-cols-5 px-gutter-xs py-gutter-xs"
    >
      {NAV_ITEMS.map((item) => {
        const active = activeScreen === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-current={active ? 'page' : undefined}
            className={`flex flex-col items-center justify-center gap-gutter-xs py-gutter-xs min-h-[52px] rounded-md text-center transition-colors duration-state-change cursor-pointer ${
              active
                ? 'bg-light-surface-container text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            <span className={`material-symbols-outlined text-title-md ${active ? 'filled' : ''}`} aria-hidden="true">
              {item.icon}
            </span>
            <span className="font-label text-label-sm leading-tight truncate max-w-full px-0.5">
              {t[item.key]}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
