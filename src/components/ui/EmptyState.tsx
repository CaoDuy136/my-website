import type { ReactNode } from "react";

interface EmptyStateProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white/60 px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-olive-light text-olive">
        {icon}
      </div>
      <h3 className="mt-4 text-base font-semibold text-charcoal">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-zinc-600">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
