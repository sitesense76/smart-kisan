import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { ImageWithFallback } from '../components/ImageWithFallback';
import {
  ASSETS,
  DIAGNOSIS_RESULTS,
  I18N,
  type DiagnosisMode,
  type Language,
} from '../data/smartKisanData';

interface CropDiseaseDoctorProps {
  lang: Language;
}

export function CropDiseaseDoctor({ lang }: CropDiseaseDoctorProps) {
  const t = I18N[lang];
  const [previewUrl, setPreviewUrl] = useState<string>(ASSETS.leafBlight);
  const [mode, setMode] = useState<DiagnosisMode>('blight');
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const runDiagnosis = (nextMode: DiagnosisMode) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setLoading(true);
    timerRef.current = window.setTimeout(() => {
      setMode(nextMode);
      setLoading(false);
    }, 550);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = typeof ev.target?.result === 'string' ? ev.target.result : '';
      if (!result) return;
      setPreviewUrl(result);
      runDiagnosis('blight');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const activeResult = mode === 'healthy' ? DIAGNOSIS_RESULTS.healthy : DIAGNOSIS_RESULTS.blight;

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Header + Demo AI badge */}
      <section className="flex items-start justify-between gap-gutter-sm">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            {t.doctorPageTitle}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">{t.doctorPageSub}</p>
        </div>
        <span className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-sunlight text-on-sunlight border border-light-outline-variant shrink-0">
          <span className="font-label text-label-sm whitespace-nowrap">Demo AI</span>
        </span>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-start">
        {/* Photo Capture & Upload Card */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
          <div className="relative rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-low">
            <ImageWithFallback
              src={previewUrl}
              alt="Crop leaf sample for disease analysis"
              fallbackIcon="psychiatry"
              fallbackLabel="Leaf Preview"
              className="w-full h-48 md:h-64 object-cover"
            />
          </div>

          <div className="grid grid-cols-2 gap-gutter-sm">
            <label className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-md rounded-md bg-light-primary text-light-on-primary cursor-pointer hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                photo_camera
              </span>
              <span className="font-label text-label-lg">{t.captureBtn}</span>
              <input
                type="file"
                accept="image/*"
                capture="environment"
                className="sr-only"
                onChange={handleFileChange}
              />
            </label>
            <label className="inline-flex items-center justify-center gap-gutter-xs min-h-[48px] px-gutter-md rounded-md bg-sunlight text-on-sunlight border border-light-outline-variant cursor-pointer hover:bg-light-secondary-container transition-colors duration-state-change whitespace-nowrap">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                upload_file
              </span>
              <span className="font-label text-label-lg">{t.uploadBtn}</span>
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={handleFileChange}
              />
            </label>
          </div>

          {/* Test States: Clear Leaf vs Healthy vs Unclear Photo */}
          <div className="flex flex-wrap items-center gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {t.trySample}
            </span>
            <button
              type="button"
              onClick={() => {
                setPreviewUrl(ASSETS.leafBlight);
                runDiagnosis('blight');
              }}
              className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                !loading && mode === 'blight'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container text-light-primary hover:bg-light-surface-container-high'
              }`}
            >
              {t.sampleBlight}
            </button>
            <button
              type="button"
              onClick={() => {
                setPreviewUrl(ASSETS.heroBanner);
                runDiagnosis('healthy');
              }}
              className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                !loading && mode === 'healthy'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container text-light-primary hover:bg-light-surface-container-high'
              }`}
            >
              {t.sampleHealthy}
            </button>
            <button
              type="button"
              onClick={() => runDiagnosis('unclear')}
              className={`px-gutter-md py-gutter-xs rounded-full font-label text-label-sm transition-colors duration-state-change cursor-pointer whitespace-nowrap ${
                !loading && mode === 'unclear'
                  ? 'bg-light-error text-light-on-error'
                  : 'bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-container-high'
              }`}
            >
              {t.sampleUnclear}
            </button>
          </div>
        </section>

        {/* Result / Loading / Unclear Panel */}
        <div className="flex flex-col gap-gutter-md">
          {loading && (
            <section
              aria-live="polite"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl flex flex-col items-center text-center gap-gutter-sm"
            >
              <span
                className="material-symbols-outlined text-headline-lg text-light-primary animate-spin"
                aria-hidden="true"
              >
                progress_activity
              </span>
              <p className="font-title text-title-md text-light-on-surface">{t.analysingTitle}</p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {t.analysingSub}
              </p>
            </section>
          )}

          {!loading && mode === 'unclear' && (
            <section
              role="alert"
              className="bg-light-error-container text-light-on-error-container rounded-xl border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-headline-md shrink-0" aria-hidden="true">
                  broken_image
                </span>
                <h2 className="font-headline text-headline-md">{t.unclearTitle}</h2>
              </div>
              <p className="font-body text-body-md">{t.unclearBody}</p>
            </section>
          )}

          {!loading && mode !== 'unclear' && (
            <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-start justify-between gap-gutter-sm">
                <div>
                  <span
                    className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-label text-label-sm mb-gutter-xs ${
                      activeResult.isHealthy
                        ? 'bg-light-surface-container text-light-primary'
                        : 'bg-light-error-container text-light-on-error-container'
                    }`}
                  >
                    {activeResult.matchBadge[lang]}
                  </span>
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    {activeResult.title[lang]}
                  </h2>
                </div>
              </div>

              <div className="p-gutter-md rounded-lg bg-light-surface-container-low flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  {t.symptomsTitle}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {activeResult.symptoms[lang]}
                </p>
              </div>

              <div className="p-gutter-md rounded-lg bg-light-surface-container-low flex flex-col gap-gutter-xs">
                <h3 className="font-title text-title-md text-light-on-surface">
                  {t.preventTitle}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {activeResult.prevent[lang]}
                </p>
              </div>

              <div className="p-gutter-md rounded-lg bg-sunlight text-on-sunlight border border-light-outline-variant flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-xs">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    health_and_safety
                  </span>
                  <h3 className="font-title text-title-md">{t.treatTitle}</h3>
                </div>
                <p className="font-body text-body-md">{activeResult.treatment[lang]}</p>
                <p
                  className={`font-label text-label-sm pt-gutter-xs ${
                    activeResult.isHealthy ? 'text-light-primary' : 'text-light-error'
                  }`}
                >
                  {activeResult.safety[lang]}
                </p>
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
