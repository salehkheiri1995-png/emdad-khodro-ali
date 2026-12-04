export default function SiteLoading() {
  return (
    <div className="container-x py-16">
      <div className="mx-auto max-w-3xl animate-pulse space-y-4">
        <div className="h-8 w-2/3 rounded-lg bg-ink/10" />
        <div className="h-4 w-full rounded bg-ink/10" />
        <div className="h-4 w-5/6 rounded bg-ink/10" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="h-40 rounded-2xl bg-ink/10" />
          <div className="h-40 rounded-2xl bg-ink/10" />
        </div>
      </div>
    </div>
  );
}
