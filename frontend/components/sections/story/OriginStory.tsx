import Icon from "@/components/ui/Icon";

export default function OriginStory() {
  return (
    <>
      <section className="w-full px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto">
          <div className="bg-surface-container-lowest rounded-3xl p-8 lg:p-16 shadow-[0_15px_45px_rgba(255,93,143,0.06)] relative overflow-hidden">
            <span className="absolute -right-6 -bottom-10 select-none text-[140px] font-headline font-extrabold text-primary-fixed/20 pointer-events-none">
              PURE{" "}
            </span>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-label font-bold bg-primary-fixed text-on-primary-fixed w-max">
                  <Icon name="history_edu" className="text-sm" /> The Origin
                </div>
                <h2 className="font-headline font-bold text-2xl lg:text-4xl text-on-surface leading-tight">
                  It Started With A Painful Migraine &amp; A Blown-Out Store Candle
                </h2>
                <p className="text-sm lg:text-base text-on-surface-variant font-medium leading-relaxed">
                  Back in 2021, our founder Priya couldn&apos;t light a candle for 15 minutes without
                  suffering splitting sensory headaches and throat irritation. A deep dive revealed a shocking
                  industry norm: over 85% of big-box candles are spun from{" "}
                  <strong className="text-on-surface font-bold">crude petroleum sludge (paraffin wax)</strong>
                  , laced with chemical phthalates and synthetic flash fixatives.
                </p>
                <div className="p-4 rounded-2xl bg-surface-container-low flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center shrink-0">
                    <Icon name="science" className="text-[20px]" />
                  </div>
                  <div className="flex flex-col">
                    <h4 className="text-xs font-headline font-bold text-on-surface">
                      The Kitchen Breakthrough
                    </h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Refusing to forfeit the joy of warm candlelight, Priya cleared her kitchen stove, melted
                      100% natural cold-pressed soy flakes, and infused pure IFRA-certified botanical essences
                      with lead-free braided cotton wicks.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6 pt-2">
                  <div>
                    <span className="font-headline font-extrabold text-3xl text-primary">0%</span>
                    <span className="block text-xs font-label text-on-surface-variant">Crude Paraffin</span>
                  </div>
                  <div className="w-[1px] h-10 bg-outline-variant"></div>
                  <div>
                    <span className="font-headline font-extrabold text-3xl text-secondary">100%</span>
                    <span className="block text-xs font-label text-on-surface-variant">
                      Coconut &amp; Soy
                    </span>
                  </div>
                  <div className="w-[1px] h-10 bg-outline-variant"></div>
                  <div>
                    <span className="font-headline font-extrabold text-3xl text-tertiary">350+</span>
                    <span className="block text-xs font-label text-on-surface-variant">
                      Recipe Iterations
                    </span>
                  </div>
                </div>
              </div>
              <div className="lg:col-span-7 flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 rounded-3xl bg-surface-container flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-label font-bold bg-error-container text-on-error-container">
                        Commercial Standard
                      </span>
                      <Icon name="close" className="text-error" />
                    </div>
                    <h3 className="font-headline font-bold text-base text-on-surface">
                      Petroleum Paraffin Wax
                    </h3>
                    <ul className="text-xs text-on-surface-variant flex flex-col gap-2 font-medium">
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-error"></span> Petroleum refinery
                        by-product
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-error"></span> Releases toluene &amp;
                        black soot
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-error"></span> Triggers synthetic
                        migraines &amp; pet distress
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-error"></span> Accelerated, uneven hollow
                        burn tunnels
                      </li>
                    </ul>
                  </div>
                  <div className="p-6 rounded-3xl bg-secondary-fixed/30 flex flex-col gap-3 relative shadow-[0_8px_24px_rgba(0,106,98,0.06)]">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-label font-bold bg-secondary-container text-on-secondary-container">
                        Lumière Purity
                      </span>
                      <Icon name="verified" className="text-secondary" />
                    </div>
                    <h3 className="font-headline font-bold text-base text-on-surface">
                      Clean Botanical Soy-Coconut
                    </h3>
                    <ul className="text-xs text-on-surface-variant flex flex-col gap-2 font-medium">
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> 100% renewable
                        farm-grown crop wax
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Completely soot-free,
                        zero headache throw
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Safe around pets, kids
                        &amp; sensitive sinuses
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span> Slow melt pool: 45-65
                        hours burn lifespan
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-primary-fixed/40 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Icon name="auto_stories" className="text-primary text-xl" />
                    <span className="text-xs font-label font-bold text-on-primary-fixed">
                      From our kitchen stove to over 12,000 sanctuaries nationwide.
                    </span>
                  </div>
                  <span className="hidden sm:inline text-xs font-label font-bold text-primary uppercase tracking-wider">
                    Est. 2021
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
