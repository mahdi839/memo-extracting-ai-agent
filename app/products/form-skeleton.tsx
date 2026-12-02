export default function FormSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/80 bg-white/85 shadow-xl shadow-indigo-950/5 ring-1 ring-indigo-950/5 backdrop-blur-sm">
      {[0, 1, 2].map((section) => (
        <div
          key={section}
          className="grid gap-6 border-b border-zinc-200 px-6 py-6 lg:grid-cols-3 dark:border-zinc-800"
        >
          <div className="space-y-2">
            <div className="h-3.5 w-32 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-3 w-48 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800/60" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2">
            <div className="h-10 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-800/60" />
            <div className="h-10 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-800/60" />
          </div>
        </div>
      ))}
      <div className="flex justify-end gap-3 px-6 py-4">
        <div className="h-10 w-20 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-800/60" />
        <div className="h-10 w-32 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
      </div>
    </div>
  );
}
