"use client";

import { useState } from "react";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

type VibeId = "chill" | "sugar" | "twilight";

const VIBES: Record<
  VibeId,
  {
    label: string;
    icon: string;
    badge: string;
    blurb: string;
    badgeTone: string;
    activeTone: string;
    hoverTone: string;
  }
> = {
  chill: {
    label: "Chill Meadow",
    icon: "spa",
    badge: "Mood: Peachy Energy",
    blurb: '🌱 "Eucalyptus breeze, spearmint tea leaves, and dewdrop white sage."',
    badgeTone: "bg-secondary-fixed text-on-secondary-fixed",
    activeTone: "bg-secondary-fixed text-on-secondary-fixed shadow-sm",
    hoverTone: "hover:bg-secondary-fixed hover:text-on-secondary-fixed",
  },
  sugar: {
    label: "Sugar Rush",
    icon: "icecream",
    badge: "Mood: Pure Serotonin",
    blurb: '🍓 "Sugared strawberries, glazed marshmallow crème, and pink spun vanilla."',
    badgeTone: "bg-primary-fixed text-on-primary-fixed",
    activeTone: "bg-primary-fixed text-on-primary-fixed shadow-sm",
    hoverTone: "hover:bg-primary-fixed hover:text-on-primary-fixed",
  },
  twilight: {
    label: "Twilight",
    icon: "bedtime",
    badge: "Mood: Velvet Chill",
    blurb: '🌙 "French night lavender, cashmere amber wood, and dreamy iris petals."',
    badgeTone: "bg-tertiary-fixed text-on-tertiary-fixed",
    activeTone: "bg-tertiary-fixed text-on-tertiary-fixed shadow-sm",
    hoverTone: "hover:bg-tertiary-fixed hover:text-on-tertiary-fixed",
  },
};

export default function VibeMeter() {
  const [vibe, setVibe] = useState<VibeId>("chill");
  const current = VIBES[vibe];

  return (
    <div className="w-full mt-4 p-5 rounded-3xl bg-surface-container-low shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Icon name="tune" className="text-tertiary text-lg" />
          <span className="font-label font-bold text-xs uppercase tracking-wider text-on-surface">
            Studio Vibe Meter
          </span>
        </div>
        <span className={cn("font-label text-xs font-bold px-3 py-1 rounded-full", current.badgeTone)}>
          {current.badge}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2" role="group" aria-label="Choose a vibe">
        {(Object.keys(VIBES) as VibeId[]).map((id) => {
          const v = VIBES[id];
          const active = id === vibe;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => setVibe(id)}
              className={cn(
                "flex flex-col sm:flex-row items-center justify-center gap-2 px-3 py-2.5 rounded-2xl font-label text-xs font-bold transition-all duration-150",
                active ? v.activeTone : cn("bg-surface-container text-on-surface-variant", v.hoverTone),
              )}
            >
              <Icon name={v.icon} className="text-[18px]" />
              <span>{v.label}</span>
            </button>
          );
        })}
      </div>
      <p className="text-xs text-on-surface-variant font-medium mt-3 italic">{current.blurb}</p>
    </div>
  );
}
