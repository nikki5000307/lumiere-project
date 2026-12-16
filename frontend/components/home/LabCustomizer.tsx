"use client";

import Link from "next/link";
import { useState } from "react";
import Icon from "@/components/ui/Icon";
import { useToast } from "@/components/ui/Toast";
import { ApiError } from "@/lib/api/client";
import { createCustomOrder } from "@/lib/api/customOrders";
import { cn } from "@/lib/utils";

const SHAPES = [
  { value: "Wave Helix", icon: "water", iconTone: "text-primary" },
  { value: "Bubble Arch", icon: "interests", iconTone: "text-on-surface-variant" },
  { value: "Pillow Stack", icon: "view_in_ar", iconTone: "text-on-surface-variant" },
];
const PALETTES = [
  {
    value: "Cotton Blossom Palette",
    label: "Cotton Blossom",
    swatch: "from-primary-container to-secondary-container",
  },
  {
    value: "Lilac Buttercup Palette",
    label: "Lilac Sun",
    swatch: "from-tertiary-fixed-dim to-primary-fixed",
  },
  { value: "Mint Sorbet Palette", label: "Mint Sorbet", swatch: "from-secondary-fixed to-surface-container" },
];
const SCENTS = [
  {
    value: "Strawberry Milk & Sweet Amber",
    title: "Strawberry Milk & Amber",
    sub: "Sweet, cozy, dreamy hug",
  },
  {
    value: "Eucalyptus Cloud & French Basil",
    title: "Eucalyptus & Basil",
    sub: "Crisp, botanical, clarifying",
  },
];

const OPTION_BASE = "lab-btn p-3 rounded-2xl shadow-sm transition-all";
const IDLE = "bg-surface-container-lowest";

export default function LabCustomizer() {
  const toast = useToast();
  const [shape, setShape] = useState(SHAPES[0].value);
  const [palette, setPalette] = useState(PALETTES[0].value);
  const [scent, setScent] = useState(SCENTS[0].value);
  const [ordering, setOrdering] = useState(false);

  async function handleOrder() {
    setOrdering(true);
    try {
      await createCustomOrder({ shape, palette, scent });
      toast.success("🎨 Your custom wax creation is in the pour queue!");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
    } finally {
      setOrdering(false);
    }
  }

  return (
    <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-12" id="lab-customizer">
      <div className="w-full bg-surface-container-low rounded-3xl p-6 sm:p-10 shadow-lg">
        <div className="max-w-xl mx-auto text-center mb-8">
          <Link
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-label font-bold uppercase tracking-wider mb-2 hover:bg-tertiary-container transition-all"
            href="/how-its-made"
          >
            <Icon name="science" className="text-xs" />
            <span>Virtual Pour Table &amp; DIY Lab</span>
            <Icon name="arrow_forward" className="text-xs" />
          </Link>
          <h2 className="font-headline font-extrabold text-3xl sm:text-4xl text-on-surface">
            Build Your Dream Candle Lab
          </h2>
          <p className="text-sm text-on-surface-variant mt-2 font-medium">
            Customize your bespoke dopamine candle recipe. Hand-poured freshly for you within 48 hours.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <fieldset>
              <legend className="block font-label font-bold text-xs uppercase tracking-wider text-on-surface mb-2">
                1. Choose Sculptural Silhouette
              </legend>
              <div className="grid grid-cols-3 gap-3">
                {SHAPES.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    aria-pressed={shape === s.value}
                    onClick={() => setShape(s.value)}
                    className={cn(
                      OPTION_BASE,
                      "flex flex-col items-center gap-1.5 text-center",
                      shape === s.value ? "bg-primary-fixed text-on-primary-fixed" : IDLE,
                    )}
                  >
                    <Icon name={s.icon} className={cn(s.iconTone, "text-2xl")} />
                    <span className="font-label text-xs font-bold text-on-surface">{s.value}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="block font-label font-bold text-xs uppercase tracking-wider text-on-surface mb-2">
                2. Pick Swirl Palette
              </legend>
              <div className="grid grid-cols-3 gap-3">
                {PALETTES.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    aria-pressed={palette === p.value}
                    onClick={() => setPalette(p.value)}
                    className={cn(
                      OPTION_BASE,
                      "flex items-center gap-2",
                      palette === p.value ? "bg-secondary-fixed text-on-secondary-fixed" : IDLE,
                    )}
                  >
                    <div className={cn("w-5 h-5 rounded-full bg-gradient-to-tr shadow-inner", p.swatch)} />
                    <span className="font-label text-xs font-bold text-on-surface truncate">{p.label}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="block font-label font-bold text-xs uppercase tracking-wider text-on-surface mb-2">
                3. Infuse Fragrance Magic
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SCENTS.map((s) => {
                  const active = scent === s.value;
                  return (
                    <button
                      key={s.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setScent(s.value)}
                      className={cn(
                        OPTION_BASE,
                        "flex items-center justify-between text-left",
                        active ? "bg-tertiary-fixed text-on-tertiary-fixed" : IDLE,
                      )}
                    >
                      <div>
                        <div className="font-label text-xs font-bold text-on-surface">{s.title}</div>
                        <div className="text-[11px] text-on-surface-variant font-medium">{s.sub}</div>
                      </div>
                      <Icon
                        name={active ? "check_circle" : "radio_button_unchecked"}
                        className={cn("text-lg", active ? "text-tertiary" : "text-on-surface-variant/40")}
                      />
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          <div className="lg:col-span-5 bg-surface-container-lowest p-6 rounded-3xl shadow-xl flex flex-col items-center text-center">
            <div className="w-full flex items-center justify-between mb-4">
              <span className="font-label font-bold text-[11px] uppercase tracking-wider text-primary">
                Lab Preview Real-Time
              </span>
              <Link
                className="font-label text-xs font-bold uppercase tracking-wider text-secondary px-3.5 py-1 rounded-full bg-secondary-fixed hover:bg-secondary-container transition-all inline-flex items-center gap-1"
                href="/story"
              >
                <span>Purity &amp; Conscience Manifesto</span>
                <Icon name="arrow_forward" className="text-xs" />
              </Link>
            </div>
            <div className="w-48 h-48 sm:w-56 sm:h-56 relative flex items-center justify-center my-3 bg-surface-container-low rounded-3xl p-4">
              <svg className="w-full h-full" fill="none" viewBox="0 0 160 160" aria-hidden="true">
                <path
                  className="animate-pulse origin-bottom"
                  d="M80 20C80 20 88 32 88 42C88 47.5 84.4 52 80 52C75.6 52 72 47.5 72 42C72 32 80 20 80 20Z"
                  fill="#ff5d8f"
                />
                <path
                  d="M80 28C80 28 84 36 84 43C84 45.2 82.2 47 80 47C77.8 47 76 45.2 76 43C76 36 80 28 80 28Z"
                  fill="#ffd9e0"
                />
                <line
                  stroke="#1b1c1a"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  x1="80"
                  x2="80"
                  y1="52"
                  y2="60"
                />
                <rect fill="#70f8e8" height="26" rx="13" width="70" x="45" y="60" />
                <rect fill="#ffd9e0" height="26" rx="13" width="80" x="40" y="82" />
                <rect fill="#b67aff" height="26" rx="13" width="64" x="48" y="104" />
                <ellipse cx="80" cy="138" fill="#eae8e4" rx="45" ry="8" />
              </svg>
            </div>
            <div className="w-full text-left bg-surface-container-low p-4 rounded-2xl mt-2 mb-4">
              <div className="text-[11px] font-label font-bold text-on-surface-variant uppercase">
                Your Custom Spec
              </div>
              <div className="font-headline font-bold text-sm text-on-surface">{shape} Candle</div>
              <div className="text-xs text-on-surface font-medium">{palette}</div>
              <div className="text-xs text-primary font-bold">{scent}</div>
            </div>
            <button
              type="button"
              onClick={handleOrder}
              disabled={ordering}
              className="w-full py-3.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label font-bold text-xs tracking-wider shadow-[0_4px_0_#b32057] active:shadow-none active:translate-y-1 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            >
              <Icon name="magic_button" className="text-sm" />
              <span>{ordering ? "Pouring…" : "Pour My Custom Candle • $44.00"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
