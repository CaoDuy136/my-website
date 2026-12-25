"use client";

import { Check, Tag, X } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/Button";
import { useShopStore } from "@/lib/store/useShopStore";

export function CouponBox() {
  const appliedCouponCode = useShopStore((s) => s.appliedCouponCode);
  const coupons = useShopStore((s) => s.coupons);
  const applyCoupon = useShopStore((s) => s.applyCoupon);
  const removeCoupon = useShopStore((s) => s.removeCoupon);

  const [inputCode, setInputCode] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activeCoupon = appliedCouponCode
    ? coupons.find((c) => c.code === appliedCouponCode && c.active) ?? null
    : null;

  const handleApply = () => {
    const res = applyCoupon(inputCode);
    if (!res.ok) {
      setErrorMsg(res.message);
    } else {
      setErrorMsg(null);
      setInputCode("");
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleApply();
    }
  };

  const quickApply = (code: string) => {
    const res = applyCoupon(code);
    if (!res.ok) {
      setErrorMsg(res.message);
    } else {
      setErrorMsg(null);
      setInputCode("");
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-zinc-600">
          <Tag className="h-3.5 w-3.5 text-olive" />
          Mã giảm giá
        </span>
        <div className="flex items-center gap-1.5">
          {(["GIAM10", "FREESHIP"] as const).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => quickApply(code)}
              className="rounded border border-zinc-300 bg-white px-2 py-0.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-olive hover:text-olive"
            >
              {code}
            </button>
          ))}
        </div>
      </div>

      {activeCoupon && appliedCouponCode ? (
        <div className="flex items-center justify-between rounded-xl border border-olive/30 bg-olive-light px-3 py-2.5 text-sm">
          <div className="flex items-center gap-2">
            <Check className="h-4 w-4 shrink-0 text-olive" />
            <div>
              <p className="font-semibold text-charcoal">{activeCoupon.code}</p>
              <p className="text-xs text-zinc-600">{activeCoupon.label}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              removeCoupon();
              setErrorMsg(null);
            }}
            aria-label="Gỡ mã giảm giá"
            className="rounded-lg p-1 text-zinc-500 hover:bg-white/70 hover:text-charcoal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : (
        <div role="group" aria-label="Áp dụng mã giảm giá" className="flex gap-2">
          <input
            type="text"
            value={inputCode}
            onChange={(e) => {
              setInputCode(e.target.value);
              if (errorMsg) setErrorMsg(null);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Nhập mã (VD: GIAM10, FREESHIP)"
            aria-label="Nhập mã giảm giá"
            className="h-10 min-w-0 flex-1 rounded-lg border border-zinc-300 bg-white px-3 text-sm text-charcoal placeholder:text-zinc-400 focus:border-olive focus:outline-none focus:ring-1 focus:ring-olive"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleApply}
            className="h-10 px-4"
          >
            Áp dụng
          </Button>
        </div>
      )}

      {errorMsg ? (
        <p role="alert" className="text-xs font-medium text-rose-600">
          {errorMsg}
        </p>
      ) : null}
    </div>
  );
}
