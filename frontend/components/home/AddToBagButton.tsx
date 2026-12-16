"use client";

import type { ReactNode } from "react";
import { useToast } from "@/components/ui/Toast";

interface AddToBagButtonProps {
  /** Product name shown in the confirmation toast. */
  name: string;
  className?: string;
  children: ReactNode;
}

/** Snag / quick-bag button. The designs have no cart page, so this confirms with a toast only. */
export default function AddToBagButton({ name, className, children }: AddToBagButtonProps) {
  const toast = useToast();
  return (
    <button
      type="button"
      className={className}
      onClick={() => toast.success(`✨ Snagged! ${name} has been added to your shopping bag.`)}
    >
      {children}
    </button>
  );
}
