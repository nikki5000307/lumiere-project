import Icon from "@/components/ui/Icon";
import FaqList from "@/components/home/FaqList";

export default function Testimonials() {
  return (
    <>
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-label font-bold mb-3">
                <Icon name="sentiment_very_satisfied" className="text-xs" />
                <span className="">Real Glow Enthusiasts</span>
              </div>
              <h2 className="font-headline font-extrabold text-3xl sm:text-4xl text-on-surface mb-6">
                Happy Wax Fanatics
              </h2>
            </div>
            <div className="space-y-4">
              <div className="bg-surface-container-lowest p-5 rounded-3xl shadow-sm">
                <div className="flex items-center gap-1 text-primary mb-2">
                  <Icon name="star" className="text-sm" filled />
                  <Icon name="star" className="text-sm" filled />
                  <Icon name="star" className="text-sm" filled />
                  <Icon name="star" className="text-sm" filled />
                  <Icon name="star" className="text-sm" filled />
                </div>
                <p className="text-xs sm:text-sm text-on-surface font-medium italic mb-3">
                  &quot;The Bubbly Pastel Wave literally cured my Sunday night blues. My entire apartment
                  smelled like warm vanilla sugar before I even struck the match!&quot;
                </p>
                <div className="flex items-center justify-between text-xs font-label">
                  <span className="font-bold text-on-surface">Maya T. — Verified Fanatic</span>
                  <span className="text-on-surface-variant font-medium">Brooklyn, NY</span>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-5 rounded-3xl shadow-sm">
                <div className="flex items-center gap-1 text-secondary mb-2">
                  <Icon name="star" className="text-sm" filled />
                  <Icon name="star" className="text-sm" filled />
                  <Icon name="star" className="text-sm" filled />
                  <Icon name="star" className="text-sm" filled />
                  <Icon name="star" className="text-sm" filled />
                </div>
                <p className="text-xs sm:text-sm text-on-surface font-medium italic mb-3">
                  &quot;Zero black smoke and zero headache. As someone migraine-prone, finding aesthetic
                  candles that don&apos;t trigger pain is a miracle.&quot;
                </p>
                <div className="flex items-center justify-between text-xs font-label">
                  <span className="font-bold text-on-surface">Chloe K. — Architect</span>
                  <span className="text-on-surface-variant font-medium">Austin, TX</span>
                </div>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center font-bold text-xs text-on-primary-fixed">
                  MT
                </div>
                <div className="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center font-bold text-xs text-on-secondary-fixed">
                  CK
                </div>
                <div className="w-8 h-8 rounded-full bg-tertiary-fixed flex items-center justify-center font-bold text-xs text-on-tertiary-fixed">
                  SL
                </div>
              </div>
              <span className="text-xs font-label font-bold text-on-surface-variant">
                Over 1,400+ rooms happily illuminated
              </span>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-label font-bold mb-3">
              <Icon name="help" className="text-xs" />
              <span className="">Pro Tips</span>
            </div>
            <h2 className="font-headline font-extrabold text-3xl sm:text-4xl text-on-surface mb-6">
              Candle Care &amp; Burning Secrets
            </h2>
            <FaqList />
          </div>
        </div>
      </section>
    </>
  );
}
