import Icon from "@/components/ui/Icon";

export default function StoryTestimonials() {
  return (
    <>
      <section className="w-full px-6 lg:px-12 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-label font-bold text-primary uppercase tracking-widest">
                Cozy Testimonials
              </span>
              <h2 className="font-headline font-extrabold text-3xl text-on-surface">
                Loved in Over 12,000 Homes
              </h2>
            </div>
            <a
              className="inline-flex items-center gap-2 text-xs font-label font-bold text-primary hover:text-on-primary-fixed-variant transition-colors"
              href="#"
            >
              <span className="">Follow @lumierecandles on Instagram</span>
              <Icon name="arrow_forward" className="text-sm" />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-[0_10px_30px_rgba(255,93,143,0.06)] flex flex-col gap-4">
              <div className="flex items-center gap-1 text-primary">
                <Icon name="star" className="text-sm" filled />
                <Icon name="star" className="text-sm" filled />
                <Icon name="star" className="text-sm" filled />
                <Icon name="star" className="text-sm" filled />
                <Icon name="star" className="text-sm" filled />
              </div>
              <p className="text-xs text-on-surface-variant font-medium leading-relaxed italic">
                &quot;I used to get blinding migraines whenever I lit candles from big mall brands. Lumière’s
                Chocolate Mousse candle literally smells like a freshly baked French patisserie, and I can
                leave it burning for 3 hours with ZERO headaches.&quot;
              </p>
              <div className="mt-auto pt-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary-fixed flex items-center justify-center font-bold text-xs text-on-primary-fixed">
                  AK
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-label font-bold text-on-surface">Ananya Kapoor</span>
                  <span className="text-[11px] text-on-surface-variant">
                    Verified Amazon Prime Buyer • Mumbai
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-[0_10px_30px_rgba(0,106,98,0.06)] flex flex-col gap-4">
              <div className="flex items-center gap-1 text-secondary">
                <Icon name="star" className="text-sm" filled />
                <Icon name="star" className="text-sm" filled />
                <Icon name="star" className="text-sm" filled />
                <Icon name="star" className="text-sm" filled />
                <Icon name="star" className="text-sm" filled />
              </div>
              <p className="text-xs text-on-surface-variant font-medium leading-relaxed italic">
                &quot;The Lotus Urli candle is pure visual art. We placed it as our festive centerpiece and
                guests couldn’t believe the petals were hand-cast pure soy wax. The water pond aesthetic is
                breathtaking.&quot;
              </p>
              <div className="mt-auto pt-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-secondary-fixed flex items-center justify-center font-bold text-xs text-on-secondary-fixed">
                  RM
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-label font-bold text-on-surface">Rohit &amp; Meera</span>
                  <span className="text-[11px] text-on-surface-variant">
                    Verified Meesho Craft Buyer • Delhi
                  </span>
                </div>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-[0_10px_30px_rgba(123,59,195,0.06)] flex flex-col gap-4">
              <div className="flex items-center gap-1 text-tertiary">
                <Icon name="star" className="text-sm" filled />
                <Icon name="star" className="text-sm" filled />
                <Icon name="star" className="text-sm" filled />
                <Icon name="star" className="text-sm" filled />
                <Icon name="star" className="text-sm" filled />
              </div>
              <p className="text-xs text-on-surface-variant font-medium leading-relaxed italic">
                &quot;The wooden crackle wick on the Ruby Milk candle is so soothing during late night reading
                sessions. You can tell real passion went into formulating these candles. Super fast Amazon
                delivery too!&quot;
              </p>
              <div className="mt-auto pt-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-tertiary-fixed flex items-center justify-center font-bold text-xs text-on-tertiary-fixed">
                  TL
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-label font-bold text-on-surface">Tanvi Lakhani</span>
                  <span className="text-[11px] text-on-surface-variant">Verified Buyer • Bengaluru</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
