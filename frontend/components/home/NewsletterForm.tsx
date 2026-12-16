"use client";

import { useState, type FormEvent } from "react";
import { ApiError } from "@/lib/api/client";
import { subscribeToNewsletter } from "@/lib/api/newsletter";
import { useToast } from "@/components/ui/Toast";

export default function NewsletterForm() {
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await subscribeToNewsletter(email.trim());
      toast.success(
        res.alreadySubscribed
          ? "💖 You're already in the Glow Club!"
          : "💖 Welcome to the Glow Club! Check your inbox for your 15% code.",
      );
      setEmail("");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="w-full max-w-md mt-6 flex flex-col sm:flex-row gap-3" onSubmit={handleSubmit}>
      <input
        className="flex-1 px-5 py-3.5 rounded-full bg-surface-container-lowest text-on-surface placeholder:text-on-surface-variant/60 font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
        placeholder="Enter your best email..."
        required
        type="email"
        name="email"
        autoComplete="email"
        aria-label="Email address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button
        className="px-7 py-3.5 rounded-full bg-primary-container hover:bg-primary text-on-primary font-label font-bold text-xs tracking-wider uppercase shadow-[0_3px_0_#b32057] active:shadow-none active:translate-y-1 transition-all disabled:opacity-70"
        type="submit"
        disabled={submitting}
      >
        {submitting ? "Joining…" : "Join Now"}
      </button>
    </form>
  );
}
