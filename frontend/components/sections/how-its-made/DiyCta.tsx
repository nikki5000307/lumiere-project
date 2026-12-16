import Link from "next/link";
import Icon from "@/components/ui/Icon";

export default function DiyCta() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full pb-16">
        <div className="bg-primary-container text-on-primary rounded-3xl p-8 sm:p-12 lg:p-16 shadow-[0_20px_50px_rgba(255,93,143,0.25)] relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-secondary-container/30 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-tertiary-container/30 rounded-full blur-3xl pointer-events-none"></div>
          <div className="relative z-10 max-w-3xl flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-lowest/20 backdrop-blur-md text-surface text-xs font-label font-bold tracking-wider uppercase w-fit">
              <Icon name="qr_code_2" className="text-sm" /> Hand-Poured By Us, Enjoyed By You
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight">
              Want the Sensory Magic Without the Kitchen Mess?
            </h2>
            <p className="font-body text-base lg:text-lg opacity-90 leading-relaxed font-medium">
              Skip the melting pots, wick tabs, and thermometer alarms. Our signature dessert lattes,
              raspberry jelly swirls, and botanical floating lotus candles are fresh out of the curing room,
              packed with joy, and ready to ship to your door today.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link
                className="inline-flex items-center gap-2 bg-surface text-on-surface px-8 py-4 rounded-full font-label text-sm font-bold shadow-md hover:scale-105 active:scale-95 transition-all"
                href="/collection"
              >
                <Icon name="shopping_bag" className="text-primary text-base" /> Shop Ready-Made Collection{" "}
              </Link>
              <a
                className="inline-flex items-center gap-2 bg-on-secondary-fixed text-secondary-fixed px-6 py-4 rounded-full font-label text-sm font-bold hover:bg-black transition-all"
                href="#"
              >
                <Icon name="bolt" className="text-base" /> Order on Amazon Prime{" "}
              </a>
              <a
                className="inline-flex items-center gap-2 bg-surface/20 text-surface hover:bg-surface/30 px-6 py-4 rounded-full font-label text-sm font-bold transition-all"
                href="#"
              >
                <Icon name="storefront" className="text-base" /> Meesho Handcrafted Store
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
