import Icon from "@/components/ui/Icon";
import NewsletterForm from "@/components/home/NewsletterForm";

export default function GlowClub() {
  return (
    <>
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-12 py-12 lg:py-16">
        <div className="relative w-full rounded-3xl bg-primary-fixed p-8 sm:p-12 overflow-hidden shadow-lg">
          <div className="absolute -right-10 -bottom-10 w-60 h-60 rounded-full bg-secondary-fixed/40 blur-2xl pointer-events-none"></div>
          <div className="absolute -left-10 -top-10 w-60 h-60 rounded-full bg-tertiary-fixed/50 blur-2xl pointer-events-none"></div>
          <div className="relative max-w-2xl mx-auto text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-surface-container-lowest text-primary flex items-center justify-center shadow-md mb-4">
              <Icon name="mark_email_unread" className="text-2xl" filled />
            </div>
            <h2 className="font-headline font-extrabold text-3xl sm:text-4xl text-on-primary-fixed tracking-tight">
              Join the Glow Club
            </h2>
            <p className="font-body text-sm sm:text-base text-on-primary-fixed-variant mt-2 max-w-md font-medium">
              Snag secret drop alerts, 15% off your first wax creation, and weekly aesthetic dopamine
              playlists.
            </p>
            <NewsletterForm />
            <p className="text-[11px] font-label text-on-primary-fixed-variant mt-3 opacity-80">
              No spam, ever. Only cozy vibes &amp; pastel eye candy.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
