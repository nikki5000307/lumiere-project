"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export type CategoryId = "beverages" | "desserts" | "lotus" | "berries";
type Filter = "all" | CategoryId;

const FilterContext = createContext<{ filter: Filter; setFilter: (f: Filter) => void } | null>(null);

function useFilter() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error("Collection filter components must be inside <CollectionFilterProvider>");
  return ctx;
}

export function CollectionFilterProvider({ children }: { children: ReactNode }) {
  const [filter, setFilter] = useState<Filter>("all");
  return <FilterContext.Provider value={{ filter, setFilter }}>{children}</FilterContext.Provider>;
}

const PILLS: Array<{ id: Filter; label: string; count?: number }> = [
  { id: "all", label: "All Creations", count: 10 },
  { id: "beverages", label: "☕ Beverages & Cafes" },
  { id: "desserts", label: "🍫 Brown World (Desserts)" },
  { id: "lotus", label: "🌸 Nature & Lotus Pond" },
  { id: "berries", label: "🍓 Berries & Botanicals" },
];

export function FilterBar() {
  const { filter, setFilter } = useFilter();
  return (
    <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-6 w-full">
      <div
        className="flex items-center gap-2 sm:gap-3 overflow-x-auto py-2 no-scrollbar"
        role="group"
        aria-label="Filter candles by collection"
      >
        {PILLS.map((p) => {
          const active = filter === p.id;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(p.id)}
              className={cn(
                "filter-pill shrink-0 px-5 py-2.5 rounded-full text-xs font-label font-bold uppercase tracking-wider transition-all",
                active
                  ? "bg-primary text-on-primary shadow-md"
                  : "bg-surface-container-low text-on-surface-variant hover:text-on-surface",
              )}
            >
              {p.label}
              {p.count !== undefined && <span className="ml-1 opacity-75 font-normal">({p.count})</span>}
            </button>
          );
        })}
      </div>
    </section>
  );
}

/** Wraps one collection chapter; hidden when a different filter is active. */
export function CategorySection({ category, children }: { category: CategoryId; children: ReactNode }) {
  const { filter } = useFilter();
  const visible = filter === "all" || filter === category;
  return (
    <section className={cn("max-w-7xl mx-auto px-6 lg:px-12 py-10 w-full", !visible && "hidden")}>
      {children}
    </section>
  );
}
