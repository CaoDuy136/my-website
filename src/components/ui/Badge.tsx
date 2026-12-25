import type { ProductBadge } from "@/types";

interface BadgeProps {
  label: string;
  tone?: "olive" | "charcoal" | "sale" | "neutral";
  className?: string;
}

const TONE_MAP: Record<NonNullable<BadgeProps["tone"]>, string> = {
  olive: "bg-olive text-white",
  charcoal: "bg-charcoal text-ivory",
  sale: "bg-amber-800 text-white",
  neutral: "bg-zinc-200/90 text-charcoal",
};

export function Badge({ label, tone = "neutral", className = "" }: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-medium tracking-wide",
        TONE_MAP[tone],
        className,
      ].join(" ")}
    >
      {label}
    </span>
  );
}

export function getProductBadgeTone(
  badge: ProductBadge
): NonNullable<BadgeProps["tone"]> {
  if (badge === "Mới") return "olive";
  if (badge === "Bán chạy") return "charcoal";
  return "sale";
}
