import Icon from "@/components/ui/Icon";

export default function CleanFunk() {
  return (
    <>
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="font-label text-xs font-bold uppercase tracking-wider text-secondary px-3 py-1 rounded-full bg-secondary-fixed">
            Purity &amp; Conscience{" "}
          </span>
          <h2 className="font-headline font-extrabold text-3xl sm:text-4xl text-on-surface mt-2">
            Why We Love Clean Funk
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant font-medium mt-1">
            We never compromise your lung health or aesthetics. Everything is formulated for ultra-clean
            serenity.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed mb-4">
              <Icon name="eco" className="text-2xl" />
            </div>
            <h3 className="font-headline font-bold text-lg text-on-surface mb-1">Clean Coconut-Soy</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Crafted from 100% natural, ethically harvested coconut and soybean wax. Slow burning and
              soot-free.
            </p>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-primary-fixed flex items-center justify-center text-on-primary-fixed mb-4">
              <Icon name="format_paint" className="text-2xl" />
            </div>
            <h3 className="font-headline font-bold text-lg text-on-surface mb-1">Lead-Free Cotton</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Braided purely from unbleached cotton fibers for a steady, crackle-free, and headache-free
              flame.
            </p>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed mb-4">
              <Icon name="palette" className="text-2xl" />
            </div>
            <h3 className="font-headline font-bold text-lg text-on-surface mb-1">Tabletop Décor Art</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Sculpted as artistic interior accents. They look sensational on coffee tables even unlit.
            </p>
          </div>
          <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-sm flex flex-col items-start">
            <div className="w-12 h-12 rounded-2xl bg-secondary-container flex items-center justify-center text-on-secondary-container mb-4">
              <Icon name="handyman" className="text-2xl" />
            </div>
            <h3 className="font-headline font-bold text-lg text-on-surface mb-1">Small Batch Crafted</h3>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Poured individually in micro runs of 30 units to ensure intense cold throw and seamless
              coloring.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
