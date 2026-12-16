import Icon from "@/components/ui/Icon";

export default function HowHero() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full py-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary-fixed text-on-primary-fixed text-xs font-label font-bold tracking-wider uppercase w-fit shadow-sm">
              <Icon name="local_fire_department" className="text-sm animate-pulse" /> The Chemistry of
              Dopamine Aroma
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-on-surface leading-tight">
              Behind the Pour &amp; The DIY Candle Lab —{" "}
              <span className="text-primary underline decoration-primary-fixed decoration-wavy decoration-2">
                100% Pure Plant Wax
              </span>{" "}
              Magic.
            </h1>
            <p className="font-body text-base lg:text-lg text-on-surface-variant leading-relaxed max-w-2xl font-medium">
              Ever wondered how we craft our realistic dessert swirls, translucent jelly ice cubes, and
              sculpted lotus petals? Explore our small-batch process, science-backed temperatures, and learn
              how to pour clean candles right in your own kitchen.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3.5 rounded-full font-label text-sm font-bold shadow-[0_4px_0_#8f0040] hover:translate-y-[-2px] active:translate-y-[1px] active:shadow-none transition-all"
                href="#lab-calculator"
              >
                <Icon name="calculate" className="text-base" /> Jump to Batch Calculator{" "}
              </a>
              <a
                className="inline-flex items-center gap-2 bg-surface-container hover:bg-surface-container-high text-on-surface px-6 py-3.5 rounded-full font-label text-sm font-bold transition-all"
                href="#steps-process"
              >
                <Icon name="auto_stories" className="text-base text-primary" /> The 5 Pour Steps
              </a>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-4 sm:pt-6">
              <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm text-center">
                <span className="block font-headline font-extrabold text-xl lg:text-2xl text-primary">
                  160°F
                </span>
                <span className="font-label text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                  Fragrance Peak
                </span>
              </div>
              <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm text-center">
                <span className="block font-headline font-extrabold text-xl lg:text-2xl text-secondary">
                  14 Days
                </span>
                <span className="font-label text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                  Cold Curing
                </span>
              </div>
              <div className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm text-center">
                <span className="block font-headline font-extrabold text-xl lg:text-2xl text-tertiary">
                  0% Lead
                </span>
                <span className="font-label text-[11px] font-bold text-on-surface-variant uppercase tracking-wider">
                  Cotton &amp; Wood Wick
                </span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="relative grid grid-cols-2 gap-4">
              <div className="col-span-2 bg-surface-container-lowest p-3 rounded-3xl shadow-[0_12px_36px_rgba(255,93,143,0.12)] relative overflow-hidden group">
                <div className="relative w-full h-64 sm:h-72 rounded-2xl overflow-hidden bg-surface-container">
                  <img
                    alt="Hyper-realistic iced latte layered gel and soy wax candle in a clear glass tumbler, surrounded by glossy roasted coffee beans on a clean cream marble surface, bright Scandinavian soft studio lighting, high resolution product photography"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOPz3g0OTIMKYn3PmR7hfO0YjDKzWnP_P5JUBEqyoTy0ayfhR9lczKpPiorpZmbZrtI2WYw_a1ePR-AKeAvK9E1MudVflnShKk-gM5PPKTabIzu5URqOJYXzkkUeMiAOb6S56IbE-3MZFokoe79BsLnQwoi-zP3tFbszIQ3T8wDtsmPjr-7iUaN9B0_MTKYNsx9rGxa_V-8VIYU4hW9AFupJZ4iVvKE_JOhJLq1ISSQ7Tj-9PBMZup"
                  />
                  <div className="absolute top-3 left-3 bg-surface/90 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-label font-bold text-on-surface shadow-sm flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-secondary-fixed animate-ping"></span> Signature
                    Gel-Soy Blend
                  </div>
                  <div className="absolute bottom-3 right-3 bg-surface-container-lowest/95 backdrop-blur-md px-3 py-1.5 rounded-2xl text-xs font-label font-bold text-on-surface shadow-sm">
                    Ice Latte Gel Formula
                  </div>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-2.5 rounded-3xl shadow-sm overflow-hidden">
                <div className="relative w-full h-36 rounded-2xl overflow-hidden bg-primary-fixed">
                  <img
                    alt="Two dessert candle jars filled with whipped cream soy base, vibrant ruby red translucent raspberry jelly glaze, topped with realistic hand-molded wax berries, resting on silk folds with soft warm light"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBB1rveP73bhdT7F5ikpGhT05VDTjEDbQ8v8U9wx9JZuv9p3xIlDG_jZM3Q4yi6rziu8geYGOLn2nKoREQLequimZ4PMPGOchSh4kksdJpH2AWp7Lmb8DtN-3SDOBw-gEq_OEoSU1Q8zlnpbp2Ok20ujveUWpkw-cvhK02GTbW6T0CRLTRKv1KaQPb3FcitgtUvbM6MXupdg7MNL3iwd41epxrtXvYyVcH26l7OTWqQltNV_gr3fMj4"
                  />
                  <span className="absolute bottom-2 left-2 bg-primary text-on-primary text-[10px] font-label font-bold px-2 py-0.5 rounded-full">
                    Berry Coulis
                  </span>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-2.5 rounded-3xl shadow-sm overflow-hidden">
                <div className="relative w-full h-36 rounded-2xl overflow-hidden bg-secondary-fixed">
                  <img
                    alt="Round brass bowl candle featuring carved pink lotus flowers and dark green water lily pads floating in translucent deep teal wax pond with delicate silver pearls, flat lay aesthetic"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCb1zF_OtSAQjDRQZBQm7lELBb-H8loaEErfB9ePVTDMZlOmgooEXOYj86EkktfU_i-Dp5jlAvIbUMDcKymP6sRJOjeJ6PC03WfMUbtvrsp1d41Oi1bHkw2PXWjm_oya506Tfdi02akfsY2MyOZEWRDNHCEMpV6XLUMKlSl011DcTKFz6KYZ_g4QmxkMJ3SxSxLxy4zWYv7xuvs542sykZhN7jxacwd5Exgo3fYnzGzPExw3nWH3w73"
                  />
                  <span className="absolute bottom-2 left-2 bg-secondary text-on-secondary text-[10px] font-label font-bold px-2 py-0.5 rounded-full">
                    Lotus Float
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
