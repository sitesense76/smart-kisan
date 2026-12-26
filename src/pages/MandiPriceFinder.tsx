import { useMemo, useState } from 'react';
import {
  I18N,
  MANDI_DATA,
  formatINR,
  type CropKey,
  type DistrictKey,
  type Language,
} from '../data/smartKisanData';

interface MandiPriceFinderProps {
  lang: Language;
  defaultDistrict: string;
  favoriteMandis: string[];
  onToggleFavoriteMandi: (name: string) => void;
}

export function MandiPriceFinder({
  lang,
  defaultDistrict,
  favoriteMandis,
  onToggleFavoriteMandi,
}: MandiPriceFinderProps) {
  const t = I18N[lang];
  const initialDistrict: DistrictKey =
    defaultDistrict.toLowerCase() === 'pune'
      ? 'pune'
      : defaultDistrict.toLowerCase() === 'nagpur'
      ? 'nagpur'
      : 'nashik';

  const [crop, setCrop] = useState<CropKey>('onion');
  const [district, setDistrict] = useState<DistrictKey>(initialDistrict);
  const [qty, setQty] = useState<number>(20);

  const rankedMandis = useMemo(() => {
    const base = MANDI_DATA[crop][district] ?? MANDI_DATA.onion.nashik;
    return base
      .map((m) => {
        const gross = m.avg * qty;
        const transport = m.dist * m.transportPerKm;
        const net = gross - transport;
        return { ...m, gross, transport, net };
      })
      .sort((a, b) => b.net - a.net);
  }, [crop, district, qty]);

  const best = rankedMandis[0];

  return (
    <div className="flex flex-col gap-gutter-lg">
      {/* Page Header + Demo Disclosure */}
      <section className="flex items-start justify-between gap-gutter-sm">
        <div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            {t.mandiPageTitle}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">{t.mandiPageSub}</p>
        </div>
        <span className="inline-flex items-center px-gutter-md py-gutter-xs rounded-full bg-sunlight text-on-sunlight border border-light-outline-variant shrink-0">
          <span className="font-label text-label-sm whitespace-nowrap">Demo Data</span>
        </span>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {/* Filters Card */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md justify-between">
          <div className="grid grid-cols-2 gap-gutter-sm">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface">{t.selectCrop}</span>
              <select
                value={crop}
                onChange={(e) => setCrop(e.target.value as CropKey)}
                className="min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary cursor-pointer"
              >
                <option value="onion">Red Onion (Kanda)</option>
                <option value="soybean">Soybean (Yellow)</option>
                <option value="cotton">Cotton (Kapas)</option>
                <option value="wheat">Wheat (Lokwan)</option>
              </select>
            </label>
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm text-light-on-surface">{t.selectDist}</span>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value as DistrictKey)}
                className="min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary cursor-pointer"
              >
                <option value="nashik">MH • Nashik</option>
                <option value="pune">MH • Pune</option>
                <option value="nagpur">MH • Nagpur</option>
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-sm text-light-on-surface">{t.qtyLabel}</span>
              <span className="font-mono text-label-lg text-light-primary tabular-nums">
                {qty} qtl
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={100}
              step={5}
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              className="w-full accent-light-primary cursor-pointer"
            />
            <div className="flex justify-between font-label text-label-sm text-light-on-surface-variant tabular-nums">
              <span>5 qtl</span>
              <span>50 qtl</span>
              <span>100 qtl</span>
            </div>
          </label>
        </section>

        {/* Most Profitable Market Highlight */}
        {best && (
          <section className="bg-sunlight text-on-sunlight border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary text-light-on-primary">
                <span className="material-symbols-outlined text-label-sm" aria-hidden="true">
                  trending_up
                </span>
                <span className="font-label text-label-sm whitespace-nowrap">{t.bestBadge}</span>
              </span>
              <span className="font-mono text-label-sm tabular-nums whitespace-nowrap">
                {best.dist} km
              </span>
            </div>
            <div className="flex items-baseline justify-between gap-gutter-sm flex-wrap">
              <h2 className="font-headline text-headline-md md:text-headline-lg text-on-sunlight">
                {best.name}
              </h2>
              <p className="font-mono text-headline-md md:text-headline-lg text-light-primary tabular-nums">
                {formatINR(best.net)}
              </p>
            </div>
            <p className="font-body text-body-md text-on-sunlight tabular-nums">
              Avg {formatINR(best.avg)}/qtl • Est. Transport {formatINR(best.transport)} ({qty} qtl)
            </p>
          </section>
        )}
      </div>

      {/* Nearby Mandis Comparison List */}
      <section className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            {t.nearbyHeading}
          </h2>
          <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
            Agmarknet Format
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-sm">
          {rankedMandis.map((m, idx) => {
            const isSaved = favoriteMandis.includes(m.name);
            return (
              <article
                key={m.name}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <div className="flex items-start justify-between gap-gutter-sm">
                  <div className="min-w-0">
                    <div className="flex items-center gap-gutter-xs flex-wrap">
                      <h3 className="font-title text-title-md text-light-on-surface">{m.name}</h3>
                      {idx === 0 && (
                        <span className="px-gutter-sm py-gutter-xs rounded-full bg-light-primary text-light-on-primary font-label text-label-sm whitespace-nowrap">
                          {t.bestNetTag}
                        </span>
                      )}
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                      {m.dist} km away • Transport ~{formatINR(m.transport)}
                    </p>
                  </div>
                  <div className="flex items-start gap-gutter-xs shrink-0">
                    <div className="text-right">
                      <p className="font-mono text-mono-md text-light-primary tabular-nums">
                        {formatINR(m.avg)}/qtl
                      </p>
                      <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        Net {formatINR(m.net)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleFavoriteMandi(m.name)}
                      aria-label={isSaved ? `Remove ${m.name} from favorites` : `Save ${m.name} to favorites`}
                      aria-pressed={isSaved}
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-state-change cursor-pointer ${
                        isSaved
                          ? 'bg-sunlight text-on-sunlight'
                          : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-light-primary'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-title-md ${isSaved ? 'filled' : ''}`}
                        aria-hidden="true"
                      >
                        bookmark
                      </span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant text-center mt-auto">
                  <div className="p-gutter-xs rounded-sm bg-light-surface-container-low">
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      {t.minLbl}
                    </p>
                    <p className="font-mono text-label-lg text-light-on-surface tabular-nums">
                      {formatINR(m.min)}
                    </p>
                  </div>
                  <div className="p-gutter-xs rounded-sm bg-sunlight">
                    <p className="font-label text-label-sm text-on-sunlight">{t.avgLbl}</p>
                    <p className="font-mono text-label-lg text-on-sunlight tabular-nums">
                      {formatINR(m.avg)}
                    </p>
                  </div>
                  <div className="p-gutter-xs rounded-sm bg-light-surface-container-low">
                    <p className="font-label text-label-sm text-light-on-surface-variant">
                      {t.maxLbl}
                    </p>
                    <p className="font-mono text-label-lg text-light-on-surface tabular-nums">
                      {formatINR(m.max)}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
