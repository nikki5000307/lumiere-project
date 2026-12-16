export interface WaxOption {
  id: "soy" | "coconuts-soy" | "gel";
  name: string;
  tagline: string;
  density: number;
}
export interface JarOption {
  oz: 4 | 8 | 12;
  label: string;
  buttonLabel: string;
  icon: string;
  iconTone: string;
  wick: string;
}

export const JARS: JarOption[] = [
  {
    oz: 4,
    label: "4 oz (Small Tin)",
    buttonLabel: "4 oz (Small Tin)",
    icon: "local_cafe",
    iconTone: "text-primary",
    wick: 'ECO-4 or 0.02" Wooden Wick',
  },
  {
    oz: 8,
    label: "8 oz (Medium Tumbler)",
    buttonLabel: "8 oz (Tumbler)",
    icon: "wine_bar",
    iconTone: "",
    wick: 'ECO-10 or 0.03" Cherry Wood',
  },
  {
    oz: 12,
    label: "12 oz (Lotus Bowl)",
    buttonLabel: "12 oz (Lotus Bowl)",
    icon: "ramen_dining",
    iconTone: "text-secondary",
    wick: "Double ECO-6 or Wide Lotus Cross-Wick",
  },
];

export const WAXES: WaxOption[] = [
  { id: "soy", name: "Golden Soy 464", tagline: "Creamy, zero-frost finish", density: 0.86 },
  { id: "coconuts-soy", name: "Coconut-Soy Blend", tagline: "Smooth melt pool & gloss", density: 0.84 },
  { id: "gel", name: "Clear Mineral Gel", tagline: "Iced drink & pond visuals", density: 0.9 },
];

export const FRAGRANCE_DESCRIPTIONS: Record<number, string> = {
  6: "Subtle Ambient",
  7: "Soft Bedroom Throw",
  8: "Standard Room Throw",
  9: "Vibrant Parlor",
  10: "Max Scent Saturation",
};

export interface CandleRecipe {
  waxGrams: number;
  waxOz: string;
  fragranceGrams: string;
  fragranceDrops: number;
}

const WATER_G_PER_FL_OZ = 29.57;
const HEADSPACE_FACTOR = 0.88; // leaves ~1/2 inch of headspace
const GRAMS_PER_OZ = 28.3495;
const DROPS_PER_GRAM = 20;

/** Same formula the Stitch page shipped with, extracted so it can be unit-tested. */
export function calculateRecipe(jarOz: number, waxDensity: number, fragrancePct: number): CandleRecipe {
  const vesselGrams = jarOz * WATER_G_PER_FL_OZ * HEADSPACE_FACTOR;
  const waxGrams = Math.round(vesselGrams * waxDensity);
  const fragranceGrams = (waxGrams * (fragrancePct / 100)).toFixed(1);
  return {
    waxGrams,
    waxOz: (waxGrams / GRAMS_PER_OZ).toFixed(2),
    fragranceGrams,
    fragranceDrops: Math.round(Number(fragranceGrams) * DROPS_PER_GRAM),
  };
}
