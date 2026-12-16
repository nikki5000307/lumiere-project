import Icon from "@/components/ui/Icon";

export default function TrustStrip() {
  return (
    <>
      <section className="w-full bg-surface-container py-3.5 my-6 overflow-hidden">
        <div className="flex items-center justify-around flex-wrap gap-4 max-w-7xl mx-auto px-6 text-xs font-label font-bold text-on-surface-variant">
          <div className="flex items-center gap-2">
            <Icon name="check_circle" className="text-secondary text-lg" />
            <span className="">100% Cotton Wicks</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="cancel" className="text-primary text-lg" />
            <span className="">No Paraffin Crude Oil</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="clean_hands" className="text-tertiary text-lg" />
            <span className="">Non-Toxic Fragrance Oils</span>
          </div>
          <div className="flex items-center gap-2">
            <Icon name="star" className="text-primary-container text-lg" />
            <span className="">Sweet Candy Table Décor</span>
          </div>
        </div>
      </section>
    </>
  );
}
