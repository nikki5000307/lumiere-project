import Icon from "@/components/ui/Icon";

export default function ScienceStrip() {
  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full pt-4 pb-6">
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-6 py-2.5 px-6 rounded-full bg-surface-container-low shadow-sm text-center">
          <div className="inline-flex items-center gap-1.5 text-xs font-label font-bold text-primary">
            <Icon name="eco" className="text-sm" filled /> 100% Non-Toxic Studio
          </div>
          <span className="text-outline-variant hidden sm:inline">•</span>
          <div className="inline-flex items-center gap-1.5 text-xs font-label font-bold text-secondary">
            <Icon name="science" className="text-sm" filled /> No Synthetic Hardening Agents
          </div>
          <span className="text-outline-variant hidden sm:inline">•</span>
          <div className="inline-flex items-center gap-1.5 text-xs font-label font-bold text-tertiary">
            <Icon name="air" className="text-sm" filled /> Zero Petroleum Solvents
          </div>
          <span className="text-outline-variant hidden md:inline">•</span>
          <div className="inline-flex items-center gap-1.5 text-xs font-label font-bold text-primary-container">
            <Icon name="cookie" className="text-sm" filled /> Food-Grade Realistic Gel &amp; Soy
          </div>
        </div>
      </div>
    </>
  );
}
