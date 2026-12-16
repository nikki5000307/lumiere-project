import Icon from "@/components/ui/Icon";

export default function GoldenRules() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full py-16">
        <div className="flex flex-col gap-3 mb-10">
          <span className="font-label font-bold text-xs uppercase tracking-widest text-primary">
            Pro Tips from the Lumière Atelier
          </span>
          <h2 className="font-headline font-extrabold text-2xl sm:text-3xl lg:text-4xl text-on-surface tracking-tight">
            Kitchen Candle Maker&apos;s 4 Golden Rules
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-surface-container-low p-6 rounded-3xl flex flex-col justify-between hover:bg-surface-container transition-colors">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center mb-4">
                <Icon name="heat" className="text-2xl" />
              </div>
              <h3 className="font-headline font-bold text-lg text-on-surface mb-2">Beat the Sinkhole</h3>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                Soy expands when hot and contracts as it hardens. If a dip appears around your wick, simply
                blow a quick 10-second pass with a hair dryer or craft heat gun to create a mirror-flat top.
              </p>
            </div>
            <div className="mt-6 pt-3 bg-surface-container-lowest/60 rounded-xl px-3 py-2 text-[11px] font-label font-bold text-on-surface-variant">
              Rule: Keep 5% leftover wax for top-ups
            </div>
          </div>
          <div className="bg-surface-container-low p-6 rounded-3xl flex flex-col justify-between hover:bg-surface-container transition-colors">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-secondary-fixed text-secondary flex items-center justify-center mb-4">
                <Icon name="sunny" className="text-2xl" />
              </div>
              <h3 className="font-headline font-bold text-lg text-on-surface mb-2">Preheat Glass Jars</h3>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                Pouring warm wax into ice-cold glass causes &quot;wet spots&quot; and uneven pulling away from
                the sides. Warm your vessels with warm water or a low oven (100°F) before pouring.
              </p>
            </div>
            <div className="mt-6 pt-3 bg-surface-container-lowest/60 rounded-xl px-3 py-2 text-[11px] font-label font-bold text-on-surface-variant">
              Result: Crystal-clear glass adhesion
            </div>
          </div>
          <div className="bg-surface-container-low p-6 rounded-3xl flex flex-col justify-between hover:bg-surface-container transition-colors">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed text-tertiary flex items-center justify-center mb-4">
                <Icon name="content_cut" className="text-2xl" />
              </div>
              <h3 className="font-headline font-bold text-lg text-on-surface mb-2">The 1/4 Inch Trim</h3>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                Always snip mushroomed wick caps down to 1/4 inch (6mm) before every single re-lighting. A
                tall wick draws excess wax and creates erratic flames.
              </p>
            </div>
            <div className="mt-6 pt-3 bg-surface-container-lowest/60 rounded-xl px-3 py-2 text-[11px] font-label font-bold text-on-surface-variant">
              Benefit: Extends candle life by 20 hours
            </div>
          </div>
          <div className="bg-surface-container-low p-6 rounded-3xl flex flex-col justify-between hover:bg-surface-container transition-colors">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary-fixed-dim text-on-primary-fixed-variant flex items-center justify-center mb-4">
                <Icon name="water" className="text-2xl" />
              </div>
              <h3 className="font-headline font-bold text-lg text-on-surface mb-2">
                Gel Clarity &amp; Flashpoints
              </h3>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                When pouring transparent gel candles (like our Ice Latte and Pond candles), use ONLY non-polar
                fragrance oils with a flash point over 170°F to maintain cloud-free clarity.
              </p>
            </div>
            <div className="mt-6 pt-3 bg-surface-container-lowest/60 rounded-xl px-3 py-2 text-[11px] font-label font-bold text-on-surface-variant">
              Rule: Stir ultra-slow to avoid air bubbles
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
