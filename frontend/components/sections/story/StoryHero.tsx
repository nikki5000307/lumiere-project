import Icon from "@/components/ui/Icon";

export default function StoryHero() {
  return (
    <>
      <section className="relative w-full overflow-hidden px-6 lg:px-12 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="flex-1 flex flex-col items-start gap-6 z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-label font-bold tracking-wider uppercase shadow-sm transform -rotate-1">
              <Icon name="cottage" className="text-[16px] text-primary" /> Artisanal Home Studio Roots
            </div>
            <h1 className="font-headline font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-on-surface leading-[1.15]">
              Poured From Passion, Crafted with Purity —{" "}
              <span className="text-primary underline decoration-primary-fixed decoration-wavy underline-offset-8">
                The Lumière Story
              </span>
            </h1>
            <p className="font-body text-base lg:text-lg text-on-surface-variant leading-relaxed max-w-xl">
              How a quiet quest for headache-free fragrance and artistic tabletop joy sparked a boutique home
              candle revolution. Real botanical waxes, culinary aesthetic craft, and zero petroleum toxins.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-label font-bold bg-surface-container-lowest text-primary shadow-[0_4px_16px_rgba(255,93,143,0.1)]">
                <Icon name="psychology" className="text-[15px]" /> Migraine Safe{" "}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-label font-bold bg-surface-container-lowest text-secondary shadow-[0_4px_16px_rgba(0,106,98,0.08)]">
                <Icon name="nest_eco_leaf" className="text-[15px]" /> 100% Coconut-Soy{" "}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-label font-bold bg-surface-container-lowest text-tertiary shadow-[0_4px_16px_rgba(123,59,195,0.08)]">
                <Icon name="palette" className="text-[15px]" /> Sculpted Dessert Forms
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <a
                className="px-7 py-3.5 rounded-full bg-primary text-on-primary text-xs lg:text-sm font-label font-bold tracking-wide shadow-[0_4px_0_#8f0040] hover:-translate-y-0.5 active:translate-y-1 active:shadow-none transition-all flex items-center gap-2"
                href="#purity-pillars"
              >
                <span className="">Explore The 4 Pillars</span>
                <Icon name="arrow_downward" className="text-[18px]" />
              </a>
              <a
                className="px-6 py-3.5 rounded-full bg-surface-container-lowest text-on-surface text-xs lg:text-sm font-label font-bold tracking-wide shadow-sm hover:bg-surface-container transition-all flex items-center gap-2"
                href="#meet-artisan"
              >
                <Icon name="favorite" className="text-primary text-[18px]" />
                <span className="">Meet Our Founder</span>
              </a>
            </div>
          </div>
          <div className="flex-1 w-full relative">
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary-fixed/40 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-10 -right-10 w-72 h-72 bg-secondary-fixed/40 rounded-full blur-3xl pointer-events-none"></div>
            <div className="grid grid-cols-12 gap-4 relative z-10">
              <div className="col-span-12 sm:col-span-7 bg-surface-container-lowest p-3 rounded-3xl shadow-[0_14px_35px_rgba(255,93,143,0.12)] group hover:-translate-y-1 transition-transform">
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-surface-container">
                  <img
                    alt="Close-up macro high angle photograph of a handcrafted brass circular urli bowl candle filled with emerald green sculpted wax water lily pads, pink lotus flower blossoms, miniature silver pearl drops, and glowing cotton wicks sitting on a clean marble surface with soft natural daylight."
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDl8JnmVZgS0l-mdFytS8e-ahwky_yhyUtvjJenIA763x-fnsZyPigHMO1KmTiPm4FXgc_IbYLRVQ5FYIrl7kLkQMwaonvMV9S9bth1KKeD60LtTu2wYFgKbKeEQZIccxFQa4moGUWkl26t0B0hEcvAmRKsFooB3cqpf7BAbanWCN5sSlFquMoNrPSzsCRIdawV4tSdN74W310Pvo5loISeW5y2onICC4YOSIqAtvkPmA4FoIZ2eJ07"
                  />
                  <div className="absolute top-3 left-3 bg-surface-container-lowest/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-label font-bold text-on-surface shadow-sm">
                    Lotus Lagoon Urli
                  </div>
                </div>
                <div className="p-3">
                  <div className="flex items-center justify-between text-xs font-label">
                    <span className="text-on-surface font-bold">Signature Water Sculpt</span>
                    <span className="text-secondary font-bold">100% Botanical Blend</span>
                  </div>
                </div>
              </div>
              <div className="col-span-12 sm:col-span-5 flex flex-col gap-4">
                <div className="bg-surface-container-lowest p-3 rounded-3xl shadow-[0_10px_25px_rgba(0,0,0,0.04)] group hover:-translate-y-1 transition-transform">
                  <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-surface-container">
                    <img
                      alt="Charming hyper-realistic chocolate mousse dessert candle in a clear tumbler glass with layers of crushed chocolate cookie crumb wax, whipped cream soy wax, cocoa swirls, miniature chocolate bar wax topper, and gentle flicker flame."
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCG1IMKjUeju6rpDey4cFokX3N5VmifsX5M0hrOxpYZANrM3t3OULAGHdDuqwso4lKvOftHRATGratKmsk3PTjNLZfoGTE82h35rVymm3nQK9DOMoWeb4oBZ2pweIW2-OBFR2WfIxfKFUNN_D7EFsegXe5vrZhDJyVprOOnF0RY9SmyxZuAk1HZSmznpDxIe-UySu1iJQSycKzJWt85dC2dLZUBMDLsOLo3JPqoiV32LyV9KRuSmj0l"
                    />
                    <div className="absolute top-2 right-2 bg-primary-fixed text-on-primary-fixed px-2.5 py-0.5 rounded-full text-[10px] font-label font-bold">
                      Dessert Art
                    </div>
                  </div>
                  <div className="p-2 pt-2.5">
                    <p className="text-xs font-headline font-bold text-on-surface truncate">
                      Chocolate Mousse Jar
                    </p>
                    <p className="text-[11px] text-on-surface-variant font-medium">
                      Rich cocoa &amp; whipped vanilla
                    </p>
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-3 rounded-3xl shadow-[0_10px_25px_rgba(0,0,0,0.04)] group hover:-translate-y-1 transition-transform">
                  <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-surface-container">
                    <img
                      alt="Studio photograph of a luxury glass tumbler candle featuring a milky white coconut wax base topped with translucent ruby red berry jelly wax embedded with realistic red wax raspberries and an organic wooden crackling wick."
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJTjRNOfbjbVSFFSWFl63rz6yhba4fYPyVX0ZuHTyxrh31wLSzZTjWgHfeREvU8fQz6PeNnq3BBBwPle6KnMnRvOELE1fR9YSxiFdjUqHCqG_k7nCIaLU0Id84WYSAPRJdNr0CyveluLXsNak4mujoqt0cBZZHkUZYrPGfSu2Oz2c2biaVW6MxJqGenKKFcLQLLa1gREBaQL279vJWsr2Sysbx-6GVwVsE9xSeJy6rrx-9CuuPLacw"
                    />
                    <div className="absolute bottom-2 left-2 bg-secondary-fixed text-on-secondary-fixed px-2.5 py-0.5 rounded-full text-[10px] font-label font-bold">
                      FSC Wood Wick
                    </div>
                  </div>
                  <div className="p-2 pt-2.5">
                    <p className="text-xs font-headline font-bold text-on-surface truncate">
                      Ruby Milk Jelly Parfait
                    </p>
                    <p className="text-[11px] text-on-surface-variant font-medium">
                      Sweet raspberries &amp; warm cream
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
