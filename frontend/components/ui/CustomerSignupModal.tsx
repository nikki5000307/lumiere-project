"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import { ApiError } from "@/lib/api/client";
import { loginCustomer, signupCustomer } from "@/lib/api/customers";
import { useAuth } from "@/components/auth/AuthProvider";
import { useToast } from "@/components/ui/Toast";

const STORAGE_KEY = "lumiere_signup_dismissed";
const DISMISS_DAYS = 7;

function isDismissed(): boolean {
  if (typeof window === "undefined") return true;
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return false;
  try {
    const { until } = JSON.parse(raw);
    return Date.now() < until;
  } catch {
    return false;
  }
}

function setDismissed(days: number) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ until: Date.now() + days * 86_400_000 }));
}

export default function CustomerSignupModal() {
  const toast = useToast();
  const { customer, loading, modal, openAuth, closeAuth, setMode, signIn } = useAuth();
  const open = modal.open;
  const isSignup = modal.mode === "signup";
  const [closing, setClosing] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const autoOpened = useRef(false);

  // Welcome popup: once the session check finishes, show it to signed-out visitors who haven't dismissed it.
  useEffect(() => {
    if (loading || customer || autoOpened.current) return;
    autoOpened.current = true;
    const timer = setTimeout(() => {
      if (!isDismissed()) openAuth("signup");
    }, 1500);
    return () => clearTimeout(timer);
  }, [loading, customer, openAuth]);

  const close = useCallback(
    (days = DISMISS_DAYS) => {
      setClosing(true);
      setDismissed(days);
      setTimeout(() => {
        closeAuth();
        setClosing(false);
        setPassword("");
        setFieldErrors({});
      }, 300);
    },
    [closeAuth],
  );

  function switchMode() {
    setMode(isSignup ? "login" : "signup");
    setPassword("");
    setFieldErrors({});
  }

  function validate(): boolean {
    const errs: Record<string, string> = {};
    if (isSignup && !name.trim()) errs.name = "Name is required.";
    if (!email.trim()) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Please enter a valid email.";
    if (isSignup) {
      if (!phone.trim()) errs.phone = "Phone number is required.";
      else if (phone.replace(/\D/g, "").length < 7) errs.phone = "Please enter a valid phone number.";
    }
    if (!password) errs.password = "Password is required.";
    else if (isSignup && password.length < 8) errs.password = "Password must be at least 8 characters.";
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const res = isSignup
        ? await signupCustomer({ name: name.trim(), email: email.trim().toLowerCase(), phone: phone.trim(), password, marketingConsent: consent })
        : await loginCustomer({ email: email.trim().toLowerCase(), password });
      signIn(res.token, res.customer);
      toast.success(res.message);
      close(365);
    } catch (err) {
      if (err instanceof ApiError && err.fieldErrors) setFieldErrors(err.fieldErrors);
      toast.error(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!open) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 transition-opacity duration-300",
        closing ? "opacity-0" : "opacity-100",
      )}
      onClick={() => close()}
    >
      <div
        className={cn(
          "relative w-full max-w-md rounded-2xl bg-surface-container-lowest shadow-2xl transition-all duration-300",
          closing ? "scale-95 opacity-0" : "scale-100 opacity-100",
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={() => close()}
          aria-label="Close"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container transition-colors"
        >
          <Icon name="close" className="text-[20px]" />
        </button>

        {/* Header */}
        <div className="flex flex-col items-center gap-2 px-8 pt-10 pb-2 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-fixed mb-2">
            <Icon name="local_fire_department" filled className="text-primary text-[28px]" />
          </div>
          <h2 className="font-headline font-extrabold text-2xl text-on-surface tracking-tight">
            {isSignup ? "Welcome to Lumière" : "Welcome back"}
          </h2>
          <p className="text-sm text-on-surface-variant leading-relaxed max-w-xs">
            {isSignup
              ? "Discover beautiful candles crafted to make every moment special."
              : "Sign in to your Lumière account."}
          </p>
        </div>

        {/* Form */}
        <form className="flex flex-col gap-4 px-8 pt-4 pb-8" onSubmit={handleSubmit} noValidate>
          {isSignup && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="signup-name" className="font-label text-xs uppercase tracking-wider text-on-surface-variant font-bold">
                Full Name
              </label>
              <input
                id="signup-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => { setName(e.target.value); setFieldErrors((p) => { const n = { ...p }; delete n.name; return n; }); }}
                className={cn(
                  "px-4 py-3 rounded-full bg-surface-container-low text-on-surface text-sm font-body placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary transition-shadow",
                  fieldErrors.name && "ring-2 ring-error",
                )}
                placeholder="e.g. Priya Sharma"
              />
              {fieldErrors.name && <span className="text-xs text-error pl-4">{fieldErrors.name}</span>}
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-email" className="font-label text-xs uppercase tracking-wider text-on-surface-variant font-bold">
              Email Address
            </label>
            <input
              id="signup-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setFieldErrors((p) => { const n = { ...p }; delete n.email; return n; }); }}
              className={cn(
                "px-4 py-3 rounded-full bg-surface-container-low text-on-surface text-sm font-body placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary transition-shadow",
                fieldErrors.email && "ring-2 ring-error",
              )}
              placeholder="you@example.com"
            />
            {fieldErrors.email && <span className="text-xs text-error pl-4">{fieldErrors.email}</span>}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="signup-password" className="font-label text-xs uppercase tracking-wider text-on-surface-variant font-bold">
              Password
            </label>
            <input
              id="signup-password"
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => { setPassword(e.target.value); setFieldErrors((p) => { const n = { ...p }; delete n.password; return n; }); }}
              className={cn(
                "px-4 py-3 rounded-full bg-surface-container-low text-on-surface text-sm font-body placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary transition-shadow",
                fieldErrors.password && "ring-2 ring-error",
              )}
              placeholder={isSignup ? "At least 8 characters" : "Your password"}
            />
            {fieldErrors.password && <span className="text-xs text-error pl-4">{fieldErrors.password}</span>}
          </div>

          {isSignup && (
            <div className="flex flex-col gap-1.5">
              <label htmlFor="signup-phone" className="font-label text-xs uppercase tracking-wider text-on-surface-variant font-bold">
                Mobile Number
              </label>
              <input
                id="signup-phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => { setPhone(e.target.value); setFieldErrors((p) => { const n = { ...p }; delete n.phone; return n; }); }}
                className={cn(
                  "px-4 py-3 rounded-full bg-surface-container-low text-on-surface text-sm font-body placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary transition-shadow",
                  fieldErrors.phone && "ring-2 ring-error",
                )}
                placeholder="+91 98765 43210"
              />
              {fieldErrors.phone && <span className="text-xs text-error pl-4">{fieldErrors.phone}</span>}
            </div>
          )}

          {isSignup && (
            <label className="flex items-start gap-3 cursor-pointer select-none px-1">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded accent-primary"
              />
              <span className="text-xs text-on-surface-variant leading-relaxed">
                I&apos;d like to receive updates about new candles, offers, and exclusive collections.
              </span>
            </label>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 w-full rounded-full bg-primary-container hover:bg-primary text-on-primary font-label font-bold text-sm tracking-wider uppercase py-3.5 shadow-[0_3px_0_#b32057] active:shadow-none active:translate-y-1 transition-all disabled:opacity-70"
          >
            {isSignup ? (submitting ? "Creating Account…" : "Create Account") : submitting ? "Signing In…" : "Sign In"}
          </button>

          <p className="text-xs text-on-surface-variant text-center">
            {isSignup ? "Already have an account? " : "New to Lumière? "}
            <button type="button" onClick={switchMode} className="font-bold text-primary hover:underline">
              {isSignup ? "Sign in" : "Create one"}
            </button>
          </p>

          <p className="text-[11px] text-on-surface-variant/70 text-center leading-relaxed px-4">
            By continuing, you agree to our privacy policy. We only use your information to improve your experience and will never share it with third parties.
          </p>
        </form>
      </div>
    </div>
  );
}