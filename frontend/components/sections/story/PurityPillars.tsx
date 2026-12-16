import Icon from "@/components/ui/Icon";

export default function PurityPillars() {
  return (
    <>
      <section className="w-full px-6 lg:px-12 py-16 bg-surface-container-low/70" id="purity-pillars">
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto gap-3">
            <span className="px-3.5 py-1 rounded-full text-xs font-label font-bold bg-secondary-fixed text-on-secondary-fixed tracking-wider uppercase">
              Guaranteed Standard{" "}
            </span>
            <h2 className="font-headline font-extrabold text-3xl lg:text-4xl text-on-surface">
              The 4 Pillars of Our Purity Manifesto
            </h2>
            <p className="text-sm font-body text-on-surface-variant font-medium">
              Every batch poured in our studio adheres to strict ethical, physiological, and artistic
              benchmarks.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-[0_8px_24px_rgba(255,93,143,0.06)] flex flex-col gap-4 relative group hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-secondary-fixed flex items-center justify-center text-secondary">
                <Icon name="spa" className="text-2xl" />
              </div>
              <span className="text-[11px] font-label font-bold text-secondary uppercase tracking-widest">
                Pillar 01
              </span>
              <h3 className="font-headline font-bold text-lg text-on-surface">100% Plant-Based Wax</h3>
              <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
                Formulated from renewable soy and creamy cold-pressed coconut wax. Completely free of crude
                petroleum paraffin, chemical hardening agents, and microplastics.
              </p>
              <div className="mt-auto pt-4 flex items-center gap-2 text-[11px] font-label font-bold text-secondary">
                <Icon name="check_circle" className="text-sm" /> Clean low-heat melt
              </div>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-[0_8px_24px_rgba(255,93,143,0.06)] flex flex-col gap-4 relative group hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-primary-fixed flex items-center justify-center text-primary">
                <Icon name="sanitizer" className="text-2xl" />
              </div>
              <span className="text-[11px] font-label font-bold text-primary uppercase tracking-widest">
                Pillar 02
              </span>
              <h3 className="font-headline font-bold text-lg text-on-surface">
                Phthalate-Free &amp; IFRA Clean
              </h3>
              <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
                Aromatherapeutic throws engineered strictly for wellness. 100% phthalate-free, certified by
                the International Fragrance Association for migraine and pet safety.
              </p>
              <div className="mt-auto pt-4 flex items-center gap-2 text-[11px] font-label font-bold text-primary">
                <Icon name="check_circle" className="text-sm" /> Zero sinus distress
              </div>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-[0_8px_24px_rgba(255,93,143,0.06)] flex flex-col gap-4 relative group hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-tertiary-fixed flex items-center justify-center text-tertiary">
                <Icon name="brush" className="text-2xl" />
              </div>
              <span className="text-[11px] font-label font-bold text-tertiary uppercase tracking-widest">
                Pillar 03
              </span>
              <h3 className="font-headline font-bold text-lg text-on-surface">Small-Batch Studio Artistry</h3>
              <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
                Every lotus blossom petal, whipped mousse swirl, and raspberry jelly topper is individually
                hand-piped, carved, and verified by our small team of artisans.
              </p>
              <div className="mt-auto pt-4 flex items-center gap-2 text-[11px] font-label font-bold text-tertiary">
                <Icon name="check_circle" className="text-sm" /> Sculpted by real hands
              </div>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-[0_8px_24px_rgba(255,93,143,0.06)] flex flex-col gap-4 relative group hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-2xl bg-surface-container-high flex items-center justify-center text-on-surface">
                <Icon name="local_shipping" className="text-2xl" />
              </div>
              <span className="text-[11px] font-label font-bold text-on-surface-variant uppercase tracking-widest">
                Pillar 04
              </span>
              <h3 className="font-headline font-bold text-lg text-on-surface">Honest Accessibility</h3>
              <p className="text-xs text-on-surface-variant font-medium leading-relaxed">
                Luxury home fragrance shouldn&apos;t demand boutique markups. Direct verified availability on
                Amazon Prime, Meesho, and Flipkart with COD and fair pricing.
              </p>
              <div className="mt-auto pt-4 flex items-center gap-2 text-[11px] font-label font-bold text-on-surface">
                <Icon name="check_circle" className="text-sm" /> Zero inflated margins
              </div>
            </div>
          </div>
          <div className="mt-6 bg-surface-container-lowest rounded-3xl p-6 lg:p-8 shadow-sm flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h4 className="font-headline font-bold text-base text-on-surface">
                  Lumière Lab Purity Verification Scorecard
                </h4>
                <p className="text-xs text-on-surface-variant font-medium">
                  Real studio benchmark parameters recorded on current active winter batches.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse"></span>
                <span className="text-xs font-label font-bold text-secondary">Studio QA Verified Today</span>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs font-label font-bold">
                  <span className="text-on-surface">Wax Carbon Purity</span>
                  <span className="text-secondary">99.8% Clean</span>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden">
                  <div className="h-full bg-secondary rounded-full" style={{ width: "99.8%" }}></div>
                </div>
                <span className="text-[11px] text-on-surface-variant">
                  Near-zero airborne particulate residue
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs font-label font-bold">
                  <span className="text-on-surface">Headache-Free Throw Rate</span>
                  <span className="text-primary">100% Gentle Diffusion</span>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden">
                  <div className="h-full bg-primary-container rounded-full" style={{ width: "95%" }}></div>
                </div>
                <span className="text-[11px] text-on-surface-variant">
                  Phthalate-free cold &amp; warm scent dispersion
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs font-label font-bold">
                  <span className="text-on-surface">Heavy Metal Detection</span>
                  <span className="text-tertiary">0.00% (Undetected)</span>
                </div>
                <div className="w-full h-3 rounded-full bg-surface-container overflow-hidden">
                  <div className="h-full bg-tertiary-container rounded-full" style={{ width: "100%" }}></div>
                </div>
                <span className="text-[11px] text-on-surface-variant">
                  Pure raw organic cotton &amp; cedar wicks
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
