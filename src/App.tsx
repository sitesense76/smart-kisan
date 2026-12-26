import { useEffect, useRef, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { BottomNav } from './components/BottomNav';
import { VoiceModal } from './components/VoiceModal';
import {
  DEFAULT_PROFILE,
  type FarmerProfileData,
  type GuideTab,
  type Language,
  type ScreenId,
} from './data/smartKisanData';
import { CropDiseaseDoctor } from './pages/CropDiseaseDoctor';
import { FarmerProfile } from './pages/FarmerProfile';
import { FarmingGuide } from './pages/FarmingGuide';
import { HomeDashboard } from './pages/HomeDashboard';
import { MandiPriceFinder } from './pages/MandiPriceFinder';

const LANG_STORAGE_KEY = 'smart_kisan_lang';
const PROFILE_STORAGE_KEY = 'smart_kisan_profile';

function loadSavedLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'hi' || saved === 'mr') return saved;
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

function loadSavedProfile(): FarmerProfileData {
  try {
    const raw = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return DEFAULT_PROFILE;
    const parsed = JSON.parse(raw) as Partial<FarmerProfileData>;
    return {
      name: typeof parsed.name === 'string' && parsed.name.trim() ? parsed.name : DEFAULT_PROFILE.name,
      district: typeof parsed.district === 'string' && parsed.district.trim() ? parsed.district : DEFAULT_PROFILE.district,
      village: typeof parsed.village === 'string' && parsed.village.trim() ? parsed.village : DEFAULT_PROFILE.village,
      acres: typeof parsed.acres === 'string' && parsed.acres.trim() ? parsed.acres : DEFAULT_PROFILE.acres,
      favoriteCrops: Array.isArray(parsed.favoriteCrops) ? parsed.favoriteCrops : DEFAULT_PROFILE.favoriteCrops,
      favoriteMandis: Array.isArray(parsed.favoriteMandis) ? parsed.favoriteMandis : DEFAULT_PROFILE.favoriteMandis,
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export default function App() {
  const [lang, setLang] = useState<Language>(loadSavedLanguage);
  const [profile, setProfile] = useState<FarmerProfileData>(loadSavedProfile);
  const [activeScreen, setActiveScreen] = useState<ScreenId>('home');
  const [guideTab, setGuideTab] = useState<GuideTab>('fertilizer');
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [hasUnreadAlerts, setHasUnreadAlerts] = useState(true);
  const tipsSectionRef = useRef<HTMLElement | null>(null);
  const pendingScrollToTipsRef = useRef(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage errors
    }
  }, [profile]);

  useEffect(() => {
    if (activeScreen === 'home' && pendingScrollToTipsRef.current) {
      pendingScrollToTipsRef.current = false;
      window.setTimeout(() => {
        tipsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, [activeScreen]);

  const handleNavigate = (
    screen: ScreenId,
    options?: { guideTab?: GuideTab; scrollToTips?: boolean }
  ) => {
    if (options?.guideTab) {
      setGuideTab(options.guideTab);
    }
    if (options?.scrollToTips) {
      pendingScrollToTipsRef.current = true;
    }
    setActiveScreen(screen);
    if (!options?.scrollToTips) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAlertsClick = () => {
    setHasUnreadAlerts(false);
    if (activeScreen === 'home') {
      tipsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      pendingScrollToTipsRef.current = true;
      setActiveScreen('home');
    }
  };

  const handleUpdateProfile = (patch: Partial<FarmerProfileData>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const handleToggleFavoriteCrop = (cropName: string) => {
    setProfile((prev) => {
      const exists = prev.favoriteCrops.includes(cropName);
      return {
        ...prev,
        favoriteCrops: exists
          ? prev.favoriteCrops.filter((c) => c !== cropName)
          : [...prev.favoriteCrops, cropName],
      };
    });
  };

  const handleToggleFavoriteMandi = (mandiName: string) => {
    setProfile((prev) => {
      const exists = prev.favoriteMandis.includes(mandiName);
      return {
        ...prev,
        favoriteMandis: exists
          ? prev.favoriteMandis.filter((m) => m !== mandiName)
          : [...prev.favoriteMandis, mandiName],
      };
    });
  };

  const locationLabel = `${profile.village || 'Niphad'}, ${profile.district || 'Nashik'} • MH`;

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
      <AppHeader
        lang={lang}
        onChangeLang={setLang}
        locationLabel={locationLabel}
        activeScreen={activeScreen}
        onNavigate={handleNavigate}
        onAlertsClick={handleAlertsClick}
        hasUnreadAlerts={hasUnreadAlerts}
      />

      <main className="flex-1 w-full max-w-md md:max-w-5xl mx-auto px-page-margin md:px-gutter-xl pt-gutter-lg pb-24 md:pb-gutter-xl">
        {activeScreen === 'home' && (
          <HomeDashboard
            lang={lang}
            profile={profile}
            tipsSectionRef={tipsSectionRef}
            onOpenVoice={() => setVoiceOpen(true)}
            onNavigate={handleNavigate}
          />
        )}
        {activeScreen === 'mandi' && (
          <MandiPriceFinder
            lang={lang}
            defaultDistrict={profile.district}
            favoriteMandis={profile.favoriteMandis}
            onToggleFavoriteMandi={handleToggleFavoriteMandi}
          />
        )}
        {activeScreen === 'doctor' && <CropDiseaseDoctor lang={lang} />}
        {activeScreen === 'guide' && (
          <FarmingGuide lang={lang} activeTab={guideTab} onChangeTab={setGuideTab} />
        )}
        {activeScreen === 'profile' && (
          <FarmerProfile
            lang={lang}
            onChangeLang={setLang}
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            onToggleFavoriteCrop={handleToggleFavoriteCrop}
            onToggleFavoriteMandi={handleToggleFavoriteMandi}
          />
        )}
      </main>

      <BottomNav lang={lang} activeScreen={activeScreen} onNavigate={handleNavigate} />

      <VoiceModal
        open={voiceOpen}
        lang={lang}
        onClose={() => setVoiceOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
