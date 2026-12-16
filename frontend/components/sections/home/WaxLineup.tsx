import Icon from "@/components/ui/Icon";
import AddToBagButton from "@/components/home/AddToBagButton";

export default function WaxLineup() {
  return (
    <>
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-20" id="wax-lineup">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-label font-bold mb-2">
              <Icon name="palette" className="text-sm" />
              <span className="">Dopamine Shelf Collection</span>
            </div>
            <h2 className="font-headline font-extrabold text-3xl sm:text-4xl text-on-surface">
              The Sweet &amp; Funky Wax Lineup
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-on-surface-variant max-w-md">
            Each silhouette is slow-poured in micro-batches with proprietary plant-based soy blend and custom
            artisanal perfumery.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-primary-fixed/20 mb-5 flex items-center justify-center">
                <img
                  alt="Close up of a sculpted pastel pink and lilac checkerboard squoval candle sitting on a glossy mint table with scattered jasmine petals, soft sunlit indoor studio lighting, whimsical playful candy atmosphere"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPuLEoGfwZrvMJUJ41fd45fR7nRIVgN6jpsrHGJL8WJRMZleO6HJKUn2-4TIlG9eEJU0yUR8vxGC-tO-cPNva5ay0Rm-1eb2C3fAlAj5KTago13qscysep3O0Qrpr8GsYDX2xnDPq0MCTi-dRLB9oD19hrvLurdnBkaeaUI_uuQDALuFUaU11oVONTSPqko4YbOsXo9ww8KFVQD508Erk-c-PjpQ0AcpaWgbUjsWtvLwO_XNikgUKC"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-primary-fixed text-on-primary-fixed font-label text-[11px] font-bold shadow-sm">
                  Bestseller
                </span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-headline font-bold text-xl text-on-surface">Marshmallow Pillow Cube</h3>
                <span className="font-headline font-extrabold text-xl text-primary">$34.00</span>
              </div>
              <p className="text-xs text-on-surface-variant mb-4">
                Vanilla glaze, warm toasted sugar, &amp; pillowy amber musk.
              </p>
              <div className="space-y-2 bg-surface-container-low p-3 rounded-2xl mb-5">
                <div className="flex items-center justify-between text-[11px] font-label font-bold text-on-surface-variant">
                  <span className="">Burn Time</span>
                  <span className="text-on-surface font-extrabold">45+ Hours</span>
                </div>
                <div className="flex items-center justify-between text-[11px] font-label font-bold text-on-surface-variant">
                  <span className="">Cold Throw</span>
                  <div className="flex text-primary">
                    <Icon name="star" className="text-xs" filled />
                    <Icon name="star" className="text-xs" filled />
                    <Icon name="star" className="text-xs" filled />
                    <Icon name="star" className="text-xs" filled />
                    <Icon name="star" className="text-xs" filled />
                  </div>
                </div>
              </div>
            </div>
            <AddToBagButton
              className="w-full py-3 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label font-bold text-xs tracking-wider shadow-[0_3px_0_#b32057] active:shadow-none active:translate-y-1 transition-all flex items-center justify-center gap-2"
              name="Marshmallow Pillow Cube"
            >
              <Icon name="shopping_cart" className="text-sm" />
              <span className="">Snag This Cutie</span>
            </AddToBagButton>
          </div>
          <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-secondary-fixed/20 mb-5 flex items-center justify-center">
                <img
                  alt="A spiral twisting helix candle in pastel pistachio mint and seafoam green sitting on a creamy marble coaster next to fresh mint sprigs, soft daylight studio product shot, playful chic aesthetic"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtFOEYga24iIqAwq0APcwUyFMW_6oXVPhIMqlqLA84Ey2hwzhNCsxIzJ1oDMSjWHoQaqkLY6fJ2dh7wYYKY61Rm6oQEFe9Kk32B6KoOEAvqpfaVQhmqifgoR8DfPG6gUjYva0Xd13nKFvkonksb0fSIo0TfAzskqlajJpKl3Q7qATErfggtov5aksafK0KHX7oMy2A8mzfwsrKZgMukgHCMs09MRU280ogq40DvpzYnP48yCPRpNLI"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed font-label text-[11px] font-bold shadow-sm">
                  Fresh Pick
                </span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-headline font-bold text-xl text-on-surface">
                  The Spiraling Spearmint Twist
                </h3>
                <span className="font-headline font-extrabold text-xl text-secondary">$36.00</span>
              </div>
              <p className="text-xs text-on-surface-variant mb-4">
                Crushed spearmint, lime leaf, iced matcha, &amp; clean cedar.
              </p>
              <div className="space-y-2 bg-surface-container-low p-3 rounded-2xl mb-5">
                <div className="flex items-center justify-between text-[11px] font-label font-bold text-on-surface-variant">
                  <span className="">Burn Time</span>
                  <span className="text-on-surface font-extrabold">38+ Hours</span>
                </div>
                <div className="flex items-center justify-between text-[11px] font-label font-bold text-on-surface-variant">
                  <span className="">Cold Throw</span>
                  <div className="flex text-secondary">
                    <Icon name="star" className="text-xs" filled />
                    <Icon name="star" className="text-xs" filled />
                    <Icon name="star" className="text-xs" filled />
                    <Icon name="star" className="text-xs" filled />
                    <Icon name="star" className="text-xs" />
                  </div>
                </div>
              </div>
            </div>
            <AddToBagButton
              className="w-full py-3 rounded-full bg-secondary hover:bg-secondary-fixed hover:text-on-secondary-fixed text-on-secondary font-label font-bold text-xs tracking-wider shadow-sm active:translate-y-1 transition-all flex items-center justify-center gap-2"
              name="Spiraling Spearmint Twist"
            >
              <Icon name="shopping_cart" className="text-sm" />
              <span className="">Snag This Cutie</span>
            </AddToBagButton>
          </div>
          <div className="bg-surface-container-lowest rounded-3xl p-6 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-tertiary-fixed/20 mb-5 flex items-center justify-center">
                <img
                  alt="Playful bubble blob candle composed of stacked pastel lilac and lavender squishy spheres on a soft yellow podium, studio lighting with cute organic botanical shadows, dreamy aesthetic"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCo3gYjQh8pCxegQ22jJBdDO_41pcwjSMzAdASLfXHvBSheEr1QH8mvLHCoELbnUuoAmy466omwPLWSFfOBGhgtQVEplz3Oc-thrtaU8nn-_VBZUK-nR61-15tRX8_icRlULE2hRrA9rjc3T818mn_D4auFylAMipNcXGPEMNJ-8lC7qsd8Qb-IRBWBcdpO3HeRrdfBT5FTGeQtNVIsCQDVqA2PbRLge2LNLYaccJJVuuSvFnHonbO0"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label text-[11px] font-bold shadow-sm">
                  Sweet Calm
                </span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-headline font-bold text-xl text-on-surface">Bubble Gum Totem</h3>
                <span className="font-headline font-extrabold text-xl text-tertiary">$42.00</span>
              </div>
              <p className="text-xs text-on-surface-variant mb-4">
                French lavender flower, sweet lilac blossom, &amp; velvet vanilla.
              </p>
              <div className="space-y-2 bg-surface-container-low p-3 rounded-2xl mb-5">
                <div className="flex items-center justify-between text-[11px] font-label font-bold text-on-surface-variant">
                  <span className="">Burn Time</span>
                  <span className="text-on-surface font-extrabold">52+ Hours</span>
                </div>
                <div className="flex items-center justify-between text-[11px] font-label font-bold text-on-surface-variant">
                  <span className="">Cold Throw</span>
                  <div className="flex text-tertiary">
                    <Icon name="star" className="text-xs" filled />
                    <Icon name="star" className="text-xs" filled />
                    <Icon name="star" className="text-xs" filled />
                    <Icon name="star" className="text-xs" filled />
                    <Icon name="star" className="text-xs" filled />
                  </div>
                </div>
              </div>
            </div>
            <AddToBagButton
              className="w-full py-3 rounded-full bg-tertiary hover:bg-tertiary-container text-on-tertiary font-label font-bold text-xs tracking-wider shadow-sm active:translate-y-1 transition-all flex items-center justify-center gap-2"
              name="Bubble Gum Totem"
            >
              <Icon name="shopping_cart" className="text-sm" />
              <span className="">Snag This Cutie</span>
            </AddToBagButton>
          </div>
        </div>
      </section>
    </>
  );
}
