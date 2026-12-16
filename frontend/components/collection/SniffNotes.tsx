"use client";

import { useId, useState, type ReactNode } from "react";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/** "View Scent Profile" accordion for a product card. */
export default function SniffNotes({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="mt-3 inline-flex items-center gap-1.5 text-xs font-label font-bold text-tertiary hover:underline"
      >
        <Icon name="scatter_plot" className="text-[15px]" />
        View Scent Profile
      </button>
      <div
        id={panelId}
        className={cn(
          "mt-2 p-3 bg-surface-container-low rounded-xl text-[11px] text-on-surface-variant space-y-1",
          !open && "hidden",
        )}
      >
        {children}
      </div>
    </>
  );
}
