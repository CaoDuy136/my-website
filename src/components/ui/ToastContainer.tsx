"use client";

import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { useShopStore } from "@/lib/store/useShopStore";

export function ToastContainer() {
  const toasts = useShopStore((s) => s.toasts);
  const dismissToast = useShopStore((s) => s.dismissToast);

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-4 right-4 z-[60] flex max-w-sm flex-col gap-2.5 sm:bottom-6 sm:right-6"
    >
      {toasts.map((toast) => {
        const icon =
          toast.variant === "success" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-olive" />
          ) : toast.variant === "error" ? (
            <AlertCircle className="h-4 w-4 shrink-0 text-rose-600" />
          ) : (
            <Info className="h-4 w-4 shrink-0 text-zinc-600" />
          );

        return (
          <div
            key={toast.id}
            role="status"
            className="pointer-events-auto flex items-start gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-charcoal shadow-lg"
          >
            <span className="mt-0.5">{icon}</span>
            <p className="flex-1 leading-snug">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Đóng thông báo"
              className="rounded p-0.5 text-zinc-400 hover:bg-zinc-100 hover:text-charcoal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
