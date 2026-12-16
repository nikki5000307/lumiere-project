import Link from "next/link";
import Icon from "@/components/ui/Icon";

export default function StoryCta() {
  return (
    <>
      <section className="w-full px-6 lg:px-12 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-br from-primary-fixed via-surface-container-lowest to-secondary-fixed/40 rounded-3xl p-8 lg:p-16 shadow-[0_20px_50px_rgba(255,93,143,0.12)] flex flex-col items-center text-center gap-6 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-primary-container/20 blur-2xl pointer-events-none"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-secondary-container/30 blur-2xl pointer-events-none"></div>
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-label font-bold bg-primary text-on-primary uppercase tracking-wider shadow-sm">
              <Icon name="auto_awesome" className="text-sm" /> Bring Home Dopamine{" "}
            </span>
            <h2 className="font-headline font-extrabold text-3xl sm:text-4xl lg:text-5xl text-on-surface max-w-2xl leading-tight">
              Ready to Bring Clean Fragrance Into Your Sanctuary?
            </h2>
            <p className="font-body text-sm lg:text-base text-on-surface-variant max-w-xl font-medium">
              Experience slow-poured coconut-soy warmth crafted with 100% pure intentions. Available directly
              on India’s most trusted marketplaces.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4 z-10">
              <Link
                className="px-8 py-4 rounded-full bg-primary text-on-primary text-xs lg:text-sm font-label font-bold tracking-wide shadow-[0_4px_0_#8f0040] hover:-translate-y-1 active:translate-y-0.5 active:shadow-none transition-all flex items-center gap-2"
                href="/collection"
              >
                <Icon name="grid_view" className="text-[18px]" />
                <span className="">Explore Handmade Catalog</span>
              </Link>
              <a
                className="px-7 py-4 rounded-full bg-surface-container-lowest text-on-surface text-xs lg:text-sm font-label font-bold tracking-wide shadow-sm hover:bg-surface-container transition-all flex items-center gap-2"
                href="#"
              >
                <Icon name="shopping_bag" className="text-secondary text-[18px]" />
                <span className="">Shop on Amazon &amp; Meesho</span>
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs font-label font-semibold text-on-surface-variant">
              <span className="flex items-center gap-1.5">
                <Icon name="local_shipping" className="text-sm text-secondary" /> Free Prime Dispatch{" "}
              </span>
              <span className="flex items-center gap-1.5">
                <Icon name="security" className="text-sm text-secondary" /> Safely Bubble Wrapped{" "}
              </span>
              <span className="flex items-center gap-1.5">
                <Icon name="payments" className="text-sm text-secondary" /> Cash On Delivery Supported
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
