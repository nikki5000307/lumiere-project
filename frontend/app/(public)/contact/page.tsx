import Icon from "@/components/ui/Icon";
import ContactForm from "@/components/contact/ContactForm";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Have a question, need help, or want a custom candle? Reach out to Lumière Candles.",
};

export default function ContactPage() {
  return (
    <section className="w-full">
      {/* Hero */}
      <div className="w-full bg-gradient-to-b from-primary-fixed/40 via-surface to-surface py-20 px-6 lg:px-12 text-center">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-fixed mb-2">
            <Icon name="mail" filled className="text-primary text-[28px]" />
          </div>
          <h1 className="font-headline font-extrabold text-3xl md:text-4xl text-on-surface tracking-tight">
            We&apos;d Love to Hear From You
          </h1>
          <p className="text-base text-on-surface-variant leading-relaxed max-w-lg">
            Have a question, need help, or want a candle made just for you?
            We&apos;re here to help.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-12 -mt-4">
        <ContactForm />

        {/* WhatsApp CTA */}
        <div className="mt-16 rounded-2xl bg-surface-container-low p-8 md:p-10 flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1 flex flex-col gap-3">
            <h2 className="font-headline font-extrabold text-xl text-on-surface">
              Prefer WhatsApp?
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Have a quick question or a custom candle idea? Message us directly
              on WhatsApp, and we&apos;ll be happy to help.
            </p>
          </div>
          <WhatsAppButton label="Chat on WhatsApp" />
        </div>

        {/* Info cards */}
        <div className="mt-12 mb-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-surface-container-lowest p-6 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary-fixed">
              <Icon name="schedule" className="text-secondary text-[22px]" />
            </div>
            <h3 className="font-label font-bold text-sm text-on-surface">
              Response Time
            </h3>
            <p className="text-xs text-on-surface-variant">
              We typically respond within 24 hours on business days.
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-surface-container-lowest p-6 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-fixed">
              <Icon name="palette" className="text-primary text-[22px]" />
            </div>
            <h3 className="font-label font-bold text-sm text-on-surface">
              Custom Orders
            </h3>
            <p className="text-xs text-on-surface-variant">
              Select &quot;Customized Candles&quot; above to tell us your dream
              candle details.
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-surface-container-lowest p-6 text-center shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-tertiary-fixed">
              <Icon
                name="verified_user"
                className="text-tertiary text-[22px]"
              />
            </div>
            <h3 className="font-label font-bold text-sm text-on-surface">
              Your Privacy
            </h3>
            <p className="text-xs text-on-surface-variant">
              Your information is safe with us. We never share your data with
              third parties.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
