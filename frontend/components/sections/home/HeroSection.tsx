import Link from "next/link";
import Icon from "@/components/ui/Icon";
import AddToBagButton from "@/components/home/AddToBagButton";
import VibeMeter from "@/components/home/VibeMeter";

export default function HeroSection() {
  return (
    <>
      <section className="relative w-full max-w-7xl mx-auto px-6 lg:px-12 py-8 lg:py-16 overflow-hidden">
        <div className="absolute -top-12 -left-12 w-80 h-80 rounded-full bg-primary-fixed/60 blur-3xl -z-10 pointer-events-none"></div>
        <div className="absolute top-1/2 -right-16 w-96 h-96 rounded-full bg-secondary-fixed/50 blur-3xl -z-10 pointer-events-none"></div>
        <div className="absolute -bottom-10 left-1/3 w-72 h-72 rounded-full bg-tertiary-fixed/60 blur-3xl -z-10 pointer-events-none"></div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed shadow-sm">
              <Icon name="favorite" className="text-[16px] text-primary" filled />
              <span className="font-label font-bold text-xs uppercase tracking-wider">
                Zero Paraffin • 100% Sensory Euphoria
              </span>
            </div>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-on-surface tracking-tight leading-[1.1]">
              Sculptural soy candles poured for{" "}
              <span className="text-primary underline decoration-primary-container decoration-wavy decoration-2 underline-offset-8">
                pure dopamine
              </span>
            </h1>
            <p className="font-body text-base sm:text-lg text-on-surface-variant font-medium max-w-xl leading-relaxed">
              Banish beige! Our funky, meltable works of art ignite room-filling aroma, sweet conversations,
              and instant serotonin. Hand-poured with love using clean botanicals.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label font-bold text-sm tracking-wide shadow-[0_4px_0_#b32057] active:shadow-none active:translate-y-1 transition-all duration-150"
                href="#wax-lineup"
              >
                <Icon name="local_fire_department" className="text-lg" filled />
                <span className="">Light the Wick</span>
              </a>
              <Link
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-surface-container-lowest hover:bg-secondary-fixed text-on-surface font-label font-bold text-sm tracking-wide shadow-md active:translate-y-0.5 transition-all duration-150"
                href="/collection"
              >
                <Icon name="explore" className="text-lg text-secondary" />
                <span className="">Explore Flavors</span>
              </Link>
            </div>
            <VibeMeter />
          </div>
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md bg-surface-container-lowest p-5 rounded-3xl shadow-xl flex flex-col">
              <div className="absolute -top-3 -right-3 z-20 px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label text-xs font-bold shadow-md -rotate-3 flex items-center gap-1">
                <Icon name="verified" className="text-sm" />
                <span className="">100% Vegan Soy Joy</span>
              </div>
              <div className="absolute top-8 -left-5 z-20 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label text-[11px] font-bold shadow-md rotate-6 flex items-center gap-1">
                <Icon name="local_fire_department" className="text-xs" />
                <span className="">Scent Throw 10/10</span>
              </div>
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-primary-fixed/20 shadow-inner">
                <img
                  alt="The Bubbly Pastel Wave sculpted soy candle in pastel tones"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500 ease-out"
                  src="https://lh3.googleusercontent.com/aida/AEtjO1UQyiu8-corUAZuQyMJcKeHzKZsY3QVw8P_EgYn5zD_DRDuFcmloAkp5vxXaLHHqc8F03cyM5Xr9Nb2MX6X_dhLpUcKOktx-hET13BYo5nhRxxixiYuTM_arc6lNMdUnjpLH9UY04b3MzLmPjyt9ILLmFsFTQpOTkkrXdhdfnIZV08_JFj_hBH8qbFE5Ek9NpmqWc3brUyXFkShq8BrfiA9_52LKTDSPtGs2vZwgSzqwwOqg-luTlv9Jg"
                />
                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-surface/90 backdrop-blur-md text-on-surface font-label text-[11px] font-bold flex items-center gap-1.5 shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span>
                  <span className="">In Studio: 18 Left</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4 pt-1">
                <div className="flex flex-col">
                  <span className="font-headline font-bold text-lg text-on-surface">
                    The Bubbly Pastel Wave
                  </span>
                  <span className="text-xs text-on-surface-variant font-medium">
                    Sweet Clementine &amp; Frosted Lavender
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-headline font-extrabold text-2xl text-primary">$38.00</span>
                  <AddToBagButton
                    className="w-10 h-10 rounded-full bg-primary hover:bg-primary-container text-on-primary flex items-center justify-center shadow-md active:scale-95 transition-all"
                    name="The Bubbly Pastel Wave"
                  >
                    <Icon name="shopping_basket" className="text-lg" />
                  </AddToBagButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
