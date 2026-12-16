import Icon from "@/components/ui/Icon";

export default function PouringSteps() {
  return (
    <>
      <section className="w-full py-16 bg-surface-container-low" id="steps-process">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="font-label font-bold text-xs uppercase tracking-widest text-primary block mb-2">
                Purity in Precision
              </span>
              <h2 className="font-headline font-extrabold text-2xl sm:text-3xl lg:text-4xl text-on-surface tracking-tight">
                The 5-Step Artisanal Pouring Process
              </h2>
            </div>
            <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-md">
              How our kitchen scientists transform organic botanical flakes into sensorial works of sculpture
              and warmth.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-2xl bg-primary-fixed text-primary flex items-center justify-center font-headline font-extrabold text-lg">
                    01
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-label font-bold bg-surface-container text-on-surface-variant">
                    175°F - 185°F
                  </span>
                </div>
                <h3 className="font-headline font-bold text-base text-on-surface mb-2">Gentle Melt Phase</h3>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed mb-4">
                  Pure golden soy flakes and organic coconut butter melt slowly over low induction heat. We
                  never exceed 185°F to preserve wax chain elasticity.
                </p>
              </div>
              <div className="pt-4 flex items-center gap-2 text-xs font-label font-bold text-primary">
                <Icon name="water_drop" className="text-sm" /> Even Thermal Distribution
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-2xl bg-secondary-fixed text-secondary flex items-center justify-center font-headline font-extrabold text-lg">
                    02
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-label font-bold bg-surface-container text-on-surface-variant">
                    160°F Optimal
                  </span>
                </div>
                <h3 className="font-headline font-bold text-base text-on-surface mb-2">
                  Therapeutic Infusion
                </h3>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed mb-4">
                  Aroma oils are stirred continuously for 120 seconds right at 160°F. Adding scent too early
                  vaporizes top notes; too late causes clouding.
                </p>
              </div>
              <div className="pt-4 flex items-center gap-2 text-xs font-label font-bold text-secondary">
                <Icon name="air" className="text-sm" /> Full Scent Molecular Bind
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-2xl bg-tertiary-fixed text-tertiary flex items-center justify-center font-headline font-extrabold text-lg">
                    03
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-label font-bold bg-surface-container text-on-surface-variant">
                    Lead &amp; Zinc Free
                  </span>
                </div>
                <h3 className="font-headline font-bold text-base text-on-surface mb-2">
                  Acoustic Wick Centering
                </h3>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed mb-4">
                  We anchor unbleached organic braided cotton or FSC-certified crackling cherry wood wicks
                  with food-safe high-temp adhesive studs.
                </p>
              </div>
              <div className="pt-4 flex items-center gap-2 text-xs font-label font-bold text-tertiary">
                <Icon name="center_focus_strong" className="text-sm" /> Zero Flame Drifting
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-2xl bg-primary-fixed-dim text-on-primary-fixed-variant flex items-center justify-center font-headline font-extrabold text-lg">
                    04
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-label font-bold bg-surface-container text-on-surface-variant">
                    Artisan Handcraft
                  </span>
                </div>
                <h3 className="font-headline font-bold text-base text-on-surface mb-2">
                  Hand-Piping &amp; Jelly Art
                </h3>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed mb-4">
                  Our whipped wax mousse is piped through pastry nozzles, crystal gel ice cubes are set by
                  hand, and silicone-molded floral petals are nestled in place.
                </p>
              </div>
              <div className="pt-4 flex items-center gap-2 text-xs font-label font-bold text-primary">
                <Icon name="palette" className="text-sm" /> 100% Unique Every Jar
              </div>
            </div>
            <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-10 h-10 rounded-2xl bg-secondary-fixed-dim text-on-secondary-fixed flex items-center justify-center font-headline font-extrabold text-lg">
                    05
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-label font-bold bg-surface-container text-on-surface-variant">
                    14 Days Rest
                  </span>
                </div>
                <h3 className="font-headline font-bold text-base text-on-surface mb-2">
                  Slow Ambient Curing
                </h3>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed mb-4">
                  Resting at 68°F in dark humidity-controlled chambers allows the botanical fat crystals to
                  align, ensuring an ultra-smooth burn pool and powerhouse hot throw.
                </p>
              </div>
              <div className="pt-4 flex items-center gap-2 text-xs font-label font-bold text-secondary">
                <Icon name="bedtime" className="text-sm" /> Maximum Cold &amp; Hot Throw
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
