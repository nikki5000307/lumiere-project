import Link from "next/link";
import Icon from "@/components/ui/Icon";

export default function PartnerStandards() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-surface-container-lowest rounded-3xl p-8 lg:p-10 shadow-xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -right-12 -top-12 w-48 h-48 bg-primary-fixed/30 rounded-full blur-2xl pointer-events-none"></div>
            <div>
              <Link
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-label font-bold uppercase tracking-wider mb-4 hover:bg-primary-container hover:text-on-primary transition-colors cursor-pointer"
                href="/story"
              >
                <Icon name="health_and_safety" className="text-[16px]" /> Botanical Purity Standard &amp;
                Story <Icon name="arrow_forward" className="text-[14px]" />
              </Link>
              <h3 className="font-headline font-bold text-2xl sm:text-3xl text-on-surface tracking-tight mb-4">
                The Science of a Cleaner, Headache-Free Burn
              </h3>
              <p className="text-sm sm:text-base text-on-surface-variant font-medium leading-relaxed mb-6">
                Commercial candles often rely on petroleum paraffin wax and chemical synthetic fragrance
                boosters that release black soot and cause sudden migraines. We hand-pour every creation using
                100% plant-derived coconut-soy wax, pure braided cotton wicks, and phthalate-free fragrance
                extracts.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-surface-container-low rounded-2xl flex flex-col gap-1.5">
                  <Icon name="air" className="text-secondary text-[24px]" />
                  <span className="font-headline font-bold text-sm text-on-surface">Zero Black Soot</span>
                  <span className="text-xs text-on-surface-variant">
                    Burns 90% cleaner than conventional paraffin.
                  </span>
                </div>
                <div className="p-4 bg-surface-container-low rounded-2xl flex flex-col gap-1.5">
                  <Icon name="timer" className="text-primary text-[24px]" />
                  <span className="font-headline font-bold text-sm text-on-surface">50+ Hours Life</span>
                  <span className="text-xs text-on-surface-variant">
                    Soy burns at lower heat, lasting 40% longer.
                  </span>
                </div>
                <div className="p-4 bg-surface-container-low rounded-2xl flex flex-col gap-1.5">
                  <Icon name="mood" className="text-tertiary text-[24px]" />
                  <span className="font-headline font-bold text-sm text-on-surface">Pure Aromatics</span>
                  <span className="text-xs text-on-surface-variant">
                    Zero synthetic phthalates or harsh petrochemicals.
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-secondary-fixed animate-pulse"></span>
                <span className="text-xs font-label font-bold text-on-surface uppercase tracking-wide">
                  Studio Small Batch Guarantee
                </span>
              </div>
              <span className="text-xs font-label text-on-surface-variant">
                Inspected &amp; Hand-Packed Daily
              </span>
            </div>
          </div>
          <div className="lg:col-span-5 bg-gradient-to-br from-surface-container-low to-surface-container-highest rounded-3xl p-8 lg:p-10 shadow-xl flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-label font-bold uppercase tracking-wider mb-4">
                <Icon name="local_shipping" className="text-[16px]" /> Buyer Safety &amp; Speed
              </div>
              <h3 className="font-headline font-bold text-2xl sm:text-3xl text-on-surface tracking-tight mb-4">
                Why We Partner with Amazon, Meesho &amp; Flipkart
              </h3>
              <p className="text-sm text-on-surface-variant font-medium leading-relaxed mb-6">
                As a studio craft kitchen, our hands belong at the wax-pouring table—not sorting logistics. By
                partnering with leading national marketplaces, we guarantee:
              </p>
              <ul className="space-y-3.5 text-xs sm:text-sm text-on-surface font-medium">
                <li className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-secondary-fixed flex items-center justify-center shrink-0">
                    <Icon name="bolt" className="text-on-secondary-fixed text-[14px]" />
                  </span>
                  <span className="">
                    <strong>Next-Day Prime Delivery</strong> with temperature-controlled courier storage.
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-tertiary-fixed flex items-center justify-center shrink-0">
                    <Icon name="lock" className="text-on-tertiary-fixed text-[14px]" />
                  </span>
                  <span className="">
                    <strong>Safe Buyer Protection</strong> with 100% hassle-free returns or instant
                    replacements.
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-primary-fixed flex items-center justify-center shrink-0">
                    <Icon name="pin_drop" className="text-on-primary-fixed text-[14px]" />
                  </span>
                  <span className="">
                    <strong>Pan-India Reach</strong> down to the smallest pincodes via Meesho &amp; Flipkart
                    hubs.
                  </span>
                </li>
              </ul>
            </div>
            <div className="mt-8 pt-6">
              <a
                className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-container text-on-primary py-3.5 px-6 rounded-full font-label font-bold text-xs uppercase tracking-wider shadow-[0_4px_0_#8f0040] active:translate-y-1 active:shadow-none transition-all"
                href="#"
              >
                <Icon name="open_in_new" className="text-[18px]" /> Explore Amazon Lumière Brand Store
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
