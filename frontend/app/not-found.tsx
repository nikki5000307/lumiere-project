import Link from "next/link";

export default function NotFound() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-24 text-center">
      <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-on-surface">This page blew out</h1>
      <p className="font-body text-on-surface-variant mt-3">
        We couldn&apos;t find what you were looking for.
      </p>
      <Link
        href="/"
        className="inline-flex mt-8 px-8 py-3.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label font-bold text-sm tracking-wide shadow-[0_4px_0_#b32057] active:shadow-none active:translate-y-1 transition-all"
      >
        Back to home
      </Link>
    </section>
  );
}
