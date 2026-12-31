"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import { NAV_LINKS } from "@/components/layout/nav-links";
import { cn } from "@/lib/utils";
import { useAuth } from "@/components/auth/AuthProvider";
import AccountModal from "@/components/auth/AccountModal";

const ACTIVE =
  "px-4 py-2 uppercase tracking-wider transition-all duration-200 bg-primary-fixed text-on-primary-fixed font-bold rounded-full shadow-[0_2px_10px_rgba(255,93,143,0.15)]";
const INACTIVE =
  "px-4 py-2 rounded-full text-xs font-label uppercase tracking-wider text-on-surface-variant hover:text-on-surface transition-all duration-200";

const LOGO_SRC =
  "https://lh3.googleusercontent.com/aida/AEtjO1UF91R3un6pXODOM3pPNpNphBZulatZLARML6AxMcqNW_YsPWhBGNqusrkheJqU6_4F6tUIEqmOz2bIZpRFlpfRP7VvdEVsVhc5-c3slUlWwIEc4FLrPH9v4gFaLCgzBxgCstbtS-_LCu3bL6McU9wOPSUGWZmHQvTloFrqjkvkIzczbnXyK_MYAgVCW899_YkUackffQ5D45q53t-HKI_x59mEd30jR6GFHLj6uAQPbhGZsgWBXHcwht4";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const { customer, openAuth } = useAuth();
  const initial = Array.from(customer?.name.trim() ?? "")[0]?.toUpperCase();

  function handleAccountClick() {
    if (!customer) return openAuth("login");
    setAccountOpen(true);
  }

  useEffect(() => {
    setOpen(false);
    setAccountOpen(false);
  }, [pathname]);

  return (
    <div className="relative h-20 bg-surface/85 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto h-full px-6 lg:px-12 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <img
            alt="Lumière Candles logo"
            className="h-9 w-auto object-contain drop-shadow-sm"
            src={LOGO_SRC}
          />
          <div className="flex flex-col">
            <span className="font-headline font-extrabold text-lg lg:text-xl tracking-tight text-on-surface leading-tight">
              Lumière Candles
            </span>
            <span className="font-label font-bold text-[9px] tracking-widest text-primary uppercase">
              Sensory Joy Candles
            </span>
          </div>
        </Link>

        <nav
          className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-low"
          aria-label="Primary"
        >
          {NAV_LINKS.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={active ? ACTIVE : INACTIVE}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            className="inline-flex items-center gap-2 bg-primary-container hover:bg-primary text-on-primary text-xs font-label font-bold tracking-wide px-5 py-2.5 rounded-full shadow-[0_4px_0_#b32057] active:shadow-none active:translate-y-1 transition-all duration-150"
            href="#"
          >
            <Icon name="auto_awesome" className="text-[16px]" />
            <span className="hidden sm:inline">
              Shop on Amazon &amp; Meesho
            </span>
            <span className="sm:hidden">Shop</span>
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden w-8 h-8 rounded-full bg-surface-container-low text-on-surface flex items-center justify-center shrink-0"
          >
            <Icon name={open ? "close" : "menu"} className="text-[18px]" />
          </button>
          <button
            type="button"
            onClick={handleAccountClick}
            aria-label={
              customer ? `Signed in as ${customer.name}. Open account` : "Sign in"
            }
            aria-haspopup={customer ? "dialog" : undefined}
            title={customer ? customer.name : "Sign in"}
            className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-sm"
          >
            {initial ? (
              <span className="font-label font-bold text-sm leading-none text-on-primary">
                {initial}
              </span>
            ) : (
              <Icon name="person" className="text-on-primary text-[18px]" />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Mobile"
        className={cn(
          "lg:hidden absolute inset-x-0 top-full bg-surface/95 backdrop-blur-xl shadow-[0_12px_30px_rgba(255,93,143,0.12)] px-6 py-4 flex-col gap-1",
          open ? "flex" : "hidden",
        )}
      >
        {NAV_LINKS.map(({ href, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "px-4 py-3 rounded-2xl text-xs font-label uppercase tracking-wider",
                active
                  ? "bg-primary-fixed text-on-primary-fixed font-bold"
                  : "text-on-surface-variant hover:bg-surface-container-low",
              )}
            >
              {label}
            </Link>
          );
        })}
      </nav>

      {accountOpen && customer && <AccountModal onClose={() => setAccountOpen(false)} />}
    </div>
  );
}
