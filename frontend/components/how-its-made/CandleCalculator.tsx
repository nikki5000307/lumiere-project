"use client";

import { useMemo, useState } from "react";
import Icon from "@/components/ui/Icon";
import { FRAGRANCE_DESCRIPTIONS, JARS, WAXES, calculateRecipe } from "@/lib/candle-calculator";
import { cn } from "@/lib/utils";

export default function CandleCalculator() {
  const [jarOz, setJarOz] = useState<number>(8);
  const [waxId, setWaxId] = useState<string>(WAXES[0].id);
  const [fragrancePct, setFragrancePct] = useState(8);

  const jar = JARS.find((j) => j.oz === jarOz) ?? JARS[1];
  const wax = WAXES.find((w) => w.id === waxId) ?? WAXES[0];
  const recipe = useMemo(
    () => calculateRecipe(jar.oz, wax.density, fragrancePct),
    [jar.oz, wax.density, fragrancePct],
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full py-16 lg:py-24" id="lab-calculator">
      <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-10 lg:p-14 shadow-[0_16px_40px_rgba(255,93,143,0.08)]">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-label font-bold uppercase tracking-wider mb-3">
            <Icon name="biotech" className="text-sm" />
            Open-Source Candle Science
          </div>
          <h2 className="font-headline font-extrabold text-2xl sm:text-3xl lg:text-4xl text-on-surface tracking-tight">
            Interactive DIY Wax &amp; Fragrance Calculator
          </h2>
          <p className="font-body text-sm sm:text-base text-on-surface-variant mt-2">
            Pouring at home? Avoid wax wastage and scent headaches. Select your vessel volume, candle wax
            type, and desired fragrance strength to calculate the exact formula down to the single gram.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="flex flex-col gap-3">
              <div className="font-label font-bold text-xs uppercase tracking-wider text-on-surface flex items-center justify-between">
                <span>1. Choose Vessel Size</span>
                <span className="text-primary font-bold">{jar.label}</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {JARS.map((j) => {
                  const active = j.oz === jarOz;
                  return (
                    <button
                      key={j.oz}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setJarOz(j.oz)}
                      className={cn(
                        "p-3.5 rounded-2xl font-label text-xs sm:text-sm font-bold text-center transition-all flex flex-col items-center gap-1 active:scale-95",
                        active
                          ? "bg-primary text-on-primary shadow-sm"
                          : "bg-surface-container hover:bg-primary-fixed/50 text-on-surface",
                      )}
                    >
                      <Icon name={j.icon} className={cn("text-lg", !active && j.iconTone)} />
                      {j.buttonLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="font-label font-bold text-xs uppercase tracking-wider text-on-surface flex items-center justify-between">
                <span>2. Wax Medium Choice</span>
                <span className="text-secondary font-bold">{wax.name}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {WAXES.map((w) => {
                  const active = w.id === waxId;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setWaxId(w.id)}
                      className={cn(
                        "p-3.5 rounded-2xl font-label text-xs sm:text-sm font-bold text-left transition-all flex flex-col gap-1 active:scale-95",
                        active
                          ? "bg-secondary text-on-secondary shadow-sm"
                          : "bg-surface-container hover:bg-secondary-fixed/50 text-on-surface",
                      )}
                    >
                      <span className="text-sm">{w.id === "soy" ? "Pure Soy 464" : w.name}</span>
                      <span
                        className={cn(
                          "text-[11px] font-normal",
                          active ? "opacity-80" : "text-on-surface-variant",
                        )}
                      >
                        {w.tagline}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="fragrance-slider"
                  className="font-label font-bold text-xs uppercase tracking-wider text-on-surface"
                >
                  3. Fragrance Load Strength
                </label>
                <span className="font-headline font-extrabold text-primary text-base">
                  {fragrancePct}% ({FRAGRANCE_DESCRIPTIONS[fragrancePct]})
                </span>
              </div>
              <div className="flex items-center gap-4 bg-surface-container p-4 rounded-2xl">
                <span className="text-xs font-label font-bold text-on-surface-variant">6% Subtle</span>
                <input
                  id="fragrance-slider"
                  className="w-full accent-primary h-2 bg-surface-container-high rounded-lg cursor-pointer"
                  type="range"
                  min={6}
                  max={10}
                  step={1}
                  value={fragrancePct}
                  onChange={(e) => setFragrancePct(Number(e.target.value))}
                />
                <span className="text-xs font-label font-bold text-primary">10% Intense</span>
              </div>
              <p className="text-xs font-body text-on-surface-variant">
                Tip: For bedrooms, 6-8% provides soothing ambient aura. For open dining spaces or coffee
                aromas, 9-10% fills whole floors.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-low rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-primary-fixed/40 rounded-full blur-2xl pointer-events-none" />
            <div>
              <div className="flex items-center justify-between pb-6">
                <div className="flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center">
                    <Icon name="receipt_long" className="text-sm" />
                  </span>
                  <h4 className="font-headline font-bold text-base text-on-surface">Your Lab Batch Card</h4>
                </div>
                <span className="text-[11px] font-label font-bold px-2.5 py-1 rounded-full bg-surface-container-lowest text-secondary">
                  Ready to Weigh
                </span>
              </div>
              <div className="space-y-4" aria-live="polite">
                <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm flex items-center justify-between">
                  <div>
                    <span className="block font-label text-[11px] font-bold text-on-surface-variant uppercase">
                      Solid Wax Flakes Required
                    </span>
                    <span className="font-headline font-extrabold text-2xl text-on-surface">
                      {recipe.waxGrams} g
                    </span>
                    <span className="text-xs text-on-surface-variant block">(approx. {recipe.waxOz} oz)</span>
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed">
                    <Icon name="grain" className="text-xl" />
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm flex items-center justify-between">
                  <div>
                    <span className="block font-label text-[11px] font-bold text-on-surface-variant uppercase">
                      Fragrance Oil Weight
                    </span>
                    <span className="font-headline font-extrabold text-2xl text-primary">
                      {recipe.fragranceGrams} g
                    </span>
                    <span className="text-xs text-on-surface-variant block">
                      (or approx. {recipe.fragranceDrops} drops)
                    </span>
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed">
                    <Icon name="opacity" className="text-xl" />
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm flex items-center justify-between">
                  <div>
                    <span className="block font-label text-[11px] font-bold text-on-surface-variant uppercase">
                      Recommended Wick Gauge
                    </span>
                    <span className="font-headline font-extrabold text-lg text-tertiary">{jar.wick}</span>
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
                    <Icon name="local_fire_department" className="text-xl" />
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 p-4 rounded-2xl bg-surface-container-lowest flex items-start gap-3">
              <Icon name="device_thermostat" className="text-primary text-xl shrink-0 mt-0.5" />
              <div className="text-xs font-body text-on-surface-variant">
                <span className="font-bold text-on-surface block font-label uppercase">
                  Pouring Checkpoint:
                </span>
                Cool wax down to <strong className="text-primary font-bold">135°F</strong> before pouring into
                container to ensure a glassy smooth top without heat fissures.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
