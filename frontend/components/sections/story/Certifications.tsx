import Icon from "@/components/ui/Icon";

export default function Certifications() {
  return (
    <>
      <section className="w-full px-6 lg:px-12 py-16 bg-surface-container-high/40">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <div className="flex flex-col items-center text-center max-w-xl mx-auto gap-2">
            <span className="text-xs font-label font-bold text-primary uppercase tracking-widest">
              Lab-Verified Standards
            </span>
            <h2 className="font-headline font-bold text-2xl lg:text-3xl text-on-surface">
              Certified Clean For Your Sanctuary
            </h2>
            <p className="text-xs lg:text-sm text-on-surface-variant font-medium">
              Zero toxic residues. Safe for expectant mothers, energetic puppies, and sensitive respiratory
              tracts.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="p-4 rounded-2xl bg-surface-container-lowest flex flex-col items-center text-center gap-2 shadow-sm">
              <span className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary">
                <Icon name="cruelty_free" className="text-[20px]" />
              </span>
              <span className="text-xs font-headline font-bold text-on-surface">100% Cruelty-Free</span>
              <span className="text-[10px] text-on-surface-variant">Never tested on animals</span>
            </div>
            <div className="p-4 rounded-2xl bg-surface-container-lowest flex flex-col items-center text-center gap-2 shadow-sm">
              <span className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                <Icon name="eco" className="text-[20px]" />
              </span>
              <span className="text-xs font-headline font-bold text-on-surface">100% Vegan Wax</span>
              <span className="text-[10px] text-on-surface-variant">Zero animal tallow or beeswax</span>
            </div>
            <div className="p-4 rounded-2xl bg-surface-container-lowest flex flex-col items-center text-center gap-2 shadow-sm">
              <span className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary">
                <Icon name="smoke_free" className="text-[20px]" />
              </span>
              <span className="text-xs font-headline font-bold text-on-surface">Zero Soot Plumes</span>
              <span className="text-[10px] text-on-surface-variant">Walls &amp; ceilings stay spotless</span>
            </div>
            <div className="p-4 rounded-2xl bg-surface-container-lowest flex flex-col items-center text-center gap-2 shadow-sm">
              <span className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center text-secondary">
                <Icon name="forest" className="text-[20px]" />
              </span>
              <span className="text-xs font-headline font-bold text-on-surface">FSC Wooden Wicks</span>
              <span className="text-[10px] text-on-surface-variant">Sustainably harvested cedar</span>
            </div>
            <div className="p-4 rounded-2xl bg-surface-container-lowest flex flex-col items-center text-center gap-2 shadow-sm">
              <span className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                <Icon name="no_drinks" className="text-[20px]" />
              </span>
              <span className="text-xs font-headline font-bold text-on-surface">Lead &amp; Zinc Free</span>
              <span className="text-[10px] text-on-surface-variant">Pure untreated cotton core</span>
            </div>
            <div className="p-4 rounded-2xl bg-surface-container-lowest flex flex-col items-center text-center gap-2 shadow-sm">
              <span className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-tertiary">
                <Icon name="health_and_safety" className="text-[20px]" />
              </span>
              <span className="text-xs font-headline font-bold text-on-surface">IFRA Certified</span>
              <span className="text-[10px] text-on-surface-variant">Safe aromatic standards</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
