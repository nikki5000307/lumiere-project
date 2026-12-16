import Icon from "@/components/ui/Icon";

export default function MeetArtisan() {
  return (
    <>
      <section className="w-full px-6 lg:px-12 py-16 lg:py-24" id="meet-artisan">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-3 max-w-xl">
              <span className="px-3.5 py-1 rounded-full text-xs font-label font-bold bg-primary-fixed text-on-primary-fixed w-max uppercase tracking-wider">
                Behind the Scenes{" "}
              </span>
              <h2 className="font-headline font-extrabold text-3xl lg:text-4xl text-on-surface">
                Meet the Artisan &amp; Step Inside Our Cozy Workshop
              </h2>
              <p className="text-sm font-body text-on-surface-variant font-medium">
                Where organic raw botanical wax blocks turn into hand-piped desserts, blooming lotus ponds,
                and sensorial dopamine.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-primary font-bold">
                <Icon name="favorite" className="text-2xl" />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-label font-bold text-on-surface">Hand-Poured in Bangalore</span>
                <span className="text-[11px] text-on-surface-variant">
                  Small daily batches of only 60 units
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 bg-surface-container-lowest p-4 rounded-3xl shadow-[0_12px_30px_rgba(255,93,143,0.06)] flex flex-col gap-4">
              <div className="w-full h-72 sm:h-96 rounded-2xl overflow-hidden relative bg-surface-container">
                <img
                  alt="Warm aesthetic shot of an artisanal female candle maker in a cozy daylight studio pouring hot golden soy wax into aesthetic molds, surrounded by drying flower petals, pastel glass jars, and measuring beakers."
                  className="w-full h-full object-cover"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXqyxU7491PNPiz6CM5hmYW4ccYzrzwBD8uRzzpbVTWB_WfbDz2zSkK782KiyGtlGNvMKluiMpnY889qCELgzelvHYOwbAxfgY_sG-VmlwPHJKDOklU6y5HpyU85dpKBc4L1OFRahwCHvaN8YuZ79tWkbs9gksywfyHnuzo8wW_DPcxhLzmPCpc3T6zS0YQYWnbuAgbU0fCZRrtcX1y-7d1pBFaTVfDK8LU2PhutACUv3oHe1bcZv9"
                />
                <div className="absolute bottom-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-4 py-2 rounded-full text-xs font-label font-bold text-on-surface shadow-md">
                  Priya stirring raw botanical botanical blends at 135°F
                </div>
              </div>
              <div className="p-2">
                <h3 className="font-headline font-bold text-lg text-on-surface">
                  Gentle Temperature Precision
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed pt-1">
                  Natural soy wax has a living memory. We hand-monitor melting temperatures down to 0.5
                  degrees Celsius so delicate floral oils don&apos;t burn off before reaching your home.
                </p>
              </div>
            </div>
            <div className="md:col-span-5 flex flex-col gap-6">
              <div className="bg-surface-container-lowest p-4 rounded-3xl shadow-[0_10px_25px_rgba(0,0,0,0.04)] flex flex-col gap-3">
                <div className="w-full h-44 rounded-2xl overflow-hidden relative bg-surface-container">
                  <img
                    alt="Macro detail of hand-piping whipped soy wax frosting onto a dessert candle using pastry icing nozzles, with pastel sprinkles and candy wax fruit garnishes nearby."
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuw9-3uLZqyAViEsUInd7NdosofMXeM4qedWhtiAcmuPrgpeWnIdQQL2Jwl82mwfZy1V5TDNMrke2zjP10ZXrnLoQ33mrO_1RqpVhwug36l0EdmjciIbx3dZE8UTrX7_RK8-F74U81mgPPJNk3cf3r50iPrXmhzvn831tFQl62YuJkf5vdV-KAOTn47yTatVn-Xkgc9eh5PLJ7lEdstPaCuGhlRTdx_zkqgb8P_x2XAn_8uDgOixAf"
                  />
                  <div className="absolute top-3 right-3 bg-secondary-fixed text-on-secondary-fixed text-[10px] font-label font-bold px-2.5 py-1 rounded-full">
                    Pastry Piping Technique
                  </div>
                </div>
                <div className="px-2">
                  <h4 className="font-headline font-bold text-sm text-on-surface">
                    Whipped Cake-Frosting Wax
                  </h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Whipped by hand using stainless steel whisks to yield an authentic dessert texture without
                    chemical foaming agents.
                  </p>
                </div>
              </div>
              <div className="bg-surface-container-lowest p-4 rounded-3xl shadow-[0_10px_25px_rgba(0,0,0,0.04)] flex flex-col gap-3">
                <div className="w-full h-44 rounded-2xl overflow-hidden relative bg-surface-container">
                  <img
                    alt="Close up of artisan hands centering and trimming an organic crackling wood wick inside a fresh translucent raspberry jelly candle jar on a clean wooden work table."
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcS-NfvzOvFZvywjEAbP58ijK07pSa0A-BW2URe99qFacOTKgOkl5DQv6BbVPpj6RJi2L9xP_hyfnJo1S-ytD9Ny_REPyCD-0iRgzOw8qL0pRjHVCJ398dY7qTG8G5T6bAjyozrUIdb6JA2VckHGsvjIxcKxA3gLXhTG02bzen8lWhJnU5LorwWg2eDCIcrvLr4D7bFxBW81R0aVO5xbQdkQnCP1tvSLf7fYcvEK-eumBaadALAZ1M"
                  />
                  <div className="absolute top-3 right-3 bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-label font-bold px-2.5 py-1 rounded-full">
                    Single Wick Centering
                  </div>
                </div>
                <div className="px-2">
                  <h4 className="font-headline font-bold text-sm text-on-surface">100% Hand Inspected</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    Every candle is naturally cured for 14 full days to allow the botanical essential bond to
                    lock in before packaging.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
