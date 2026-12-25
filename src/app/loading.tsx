export default function Loading() {
  return (
    <div className="container-shell py-12">
      <div className="animate-pulse space-y-6">
        <div className="h-8 w-56 rounded-lg bg-zinc-200" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="space-y-3">
              <div className="aspect-[4/5] rounded-2xl bg-zinc-200" />
              <div className="h-4 w-3/4 rounded bg-zinc-200" />
              <div className="h-4 w-1/3 rounded bg-zinc-200" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
