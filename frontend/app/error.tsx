"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="max-w-3xl mx-auto px-6 py-24 text-center">
      <h1 className="font-display font-extrabold text-4xl text-on-surface">Something went wrong</h1>
      <p className="font-body text-on-surface-variant mt-3">Please try again.</p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 px-8 py-3.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label font-bold text-sm"
      >
        Retry
      </button>
    </section>
  );
}
