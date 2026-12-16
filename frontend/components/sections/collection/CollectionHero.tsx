import Icon from "@/components/ui/Icon";

export default function CollectionHero() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-10 w-full">
        <div className="bg-gradient-to-br from-primary-fixed/40 via-surface-container-lowest to-secondary-fixed/30 rounded-3xl p-8 lg:p-14 shadow-xl relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-primary-fixed-dim/40 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-16 -left-16 w-72 h-72 bg-secondary-fixed/40 rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative z-10 max-w-4xl flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start bg-surface-container-lowest px-4 py-1.5 rounded-full shadow-sm text-xs font-label uppercase tracking-widest text-primary font-bold">
              <Icon name="eco" className="text-[16px] text-primary" filled /> Fresh Studio Pour • Pure Artisan
              Magic
            </div>
            <h1 className="font-headline text-3xl sm:text-5xl lg:text-6xl font-extrabold text-on-surface tracking-tight leading-[1.12]">
              Hand-Crafted Art You Can Melt — <span className="text-primary italic">100% Natural,</span>{" "}
              Poured with Love
            </h1>
            <p className="font-body text-base sm:text-lg text-on-surface-variant font-medium max-w-3xl leading-relaxed">
              Every single candle is handmade in small home batches with pure soy wax, botanical oils, and
              natural cotton wicks. We aren&apos;t a big factory; we are passionate artisans sharing warmth,
              sweet memories, and sensorial dopamine.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <div className="inline-flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-full shadow-sm text-xs font-label font-bold text-on-surface">
                <Icon name="verified" className="text-secondary text-[18px]" /> 100% Natural Pure Soy &amp;
                Vegan Wax
              </div>
              <div className="inline-flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-full shadow-sm text-xs font-label font-bold text-on-surface">
                <Icon name="palette" className="text-tertiary text-[18px]" /> Homemade Batches Handcrafted in
                Studio
              </div>
              <div className="inline-flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-full shadow-sm text-xs font-label font-bold text-on-surface">
                <Icon name="shield" className="text-primary text-[18px]" /> Zero Paraffin Non-Toxic &amp;
                Clean
              </div>
              <div className="inline-flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-full shadow-sm text-xs font-label font-bold text-on-surface">
                <Icon name="storefront" className="text-secondary text-[18px]" /> Official Stores on Amazon,
                Meesho, Flipkart
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
