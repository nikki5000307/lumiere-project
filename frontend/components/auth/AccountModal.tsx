"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";
import { useAuth } from "@/components/auth/AuthProvider";
import { useToast } from "@/components/ui/Toast";

const BTN =
  "w-full rounded-full font-label font-bold text-sm tracking-wider uppercase py-3.5 transition-all";
const PRIMARY_BTN = `${BTN} bg-primary-container hover:bg-primary text-on-primary shadow-[0_3px_0_#b32057] active:shadow-none active:translate-y-1`;
const SECONDARY_BTN = `${BTN} bg-surface-container-low hover:bg-surface-container text-on-surface`;

function Overlay({
  labelledBy,
  onDismiss,
  children,
}: {
  labelledBy: string;
  onDismiss: () => void;
  children: ReactNode;
}) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
      onClick={onDismiss}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        className="relative flex w-full max-w-sm flex-col items-center gap-4 rounded-2xl bg-surface-container-lowest px-8 py-10 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

export default function AccountModal({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const toast = useToast();
  const { customer, signOut } = useAuth();
  const [confirming, setConfirming] = useState(false);

  // Escape backs out one step: confirmation first, then the account modal.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (confirming) setConfirming(false);
      else onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [confirming, onClose]);

  if (!customer) return null;

  function handleYes() {
    onClose();
    signOut();
    toast.success("You've been signed out. See you soon!");
  }

  function handleNo() {
    onClose();
    router.push("/");
  }

  // Portal to <body>: the navbar's backdrop blur would otherwise trap fixed overlays inside it.
  return createPortal(
    <>
      <Overlay labelledBy="account-title" onDismiss={onClose}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-on-surface-variant hover:bg-surface-container transition-colors"
        >
          <Icon name="close" className="text-[20px]" />
        </button>
        <h2
          id="account-title"
          className="font-headline font-extrabold text-xl text-on-surface break-words max-w-full"
        >
          {customer.name}
        </h2>
        <p className="text-sm text-on-surface-variant break-all">{customer.email}</p>
        <button type="button" autoFocus className={PRIMARY_BTN} onClick={() => setConfirming(true)}>
          Sign Out
        </button>
      </Overlay>

      {confirming && (
        <Overlay labelledBy="confirm-title" onDismiss={() => setConfirming(false)}>
          <h2 id="confirm-title" className="font-headline font-extrabold text-xl text-on-surface">
            Are you sure you want to sign out?
          </h2>
          <div className="flex w-full gap-3">
            <button type="button" autoFocus className={SECONDARY_BTN} onClick={handleNo}>
              No
            </button>
            <button type="button" className={PRIMARY_BTN} onClick={handleYes}>
              Yes
            </button>
          </div>
        </Overlay>
      )}
    </>,
    document.body,
  );
}
