"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/** "Zero-Paraffin Batch Tested" badge: visible on sm+ immediately, after 2.2s on small screens. */
export default function PurityToast() {
  const [dismissed, setDismissed] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setRevealed(true), 2200);
    return () => window.clearTimeout(t);
  }, []);

  if (dismissed) return null;

  return (
    <div
      className={cn(
        "fixed bottom-6 right-6 z-40 items-center gap-3 px-4 py-3 rounded-full bg-surface-container-lowest text-on-surface shadow-[0_12px_36px_rgba(255,93,143,0.18)] transition-all transform duration-300",
        revealed ? "flex" : "hidden sm:flex",
      )}
    >
      <span className="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary">
        <Icon name="eco" className="text-sm font-bold" />
      </span>
      <div className="flex flex-col pr-2">
        <span className="text-xs font-label font-bold text-on-surface">Zero-Paraffin Batch Tested</span>
        <span className="text-[11px] text-on-surface-variant font-medium">
          100% soy &amp; coconut botanical burn
        </span>
      </div>
      <button
        type="button"
        aria-label="Dismiss"
        onClick={() => setDismissed(true)}
        className="text-on-surface-variant hover:text-primary transition-colors p-1"
      >
        <Icon name="close" className="text-sm" />
      </button>
    </div>
  );
}
