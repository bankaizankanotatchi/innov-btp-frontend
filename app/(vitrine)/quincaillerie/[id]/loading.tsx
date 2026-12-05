/** Affiché immédiatement au clic sur un produit, pendant le chargement de la fiche. */
export default function Loading() {
  return (
    <div className="bg-white min-h-screen pt-28 pb-16" aria-busy="true" aria-live="polite">
      <span className="sr-only">Chargement de la fiche produit…</span>
      <div className="max-w-7xl mx-auto px-4 md:px-8 animate-pulse">
        <div className="h-4 w-64 max-w-full rounded bg-slate-100 mb-4" />
        <div className="h-10 w-48 rounded-xl bg-slate-100 mb-2" />
        <div className="border border-slate-100 rounded-2xl p-2 md:p-6 lg:p-8 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-5 flex justify-center">
              <div className="aspect-square w-full max-w-[400px] rounded-2xl bg-slate-100" />
            </div>
            <div className="lg:col-span-7 space-y-4 py-2">
              <div className="h-5 w-28 rounded-full bg-slate-100" />
              <div className="h-8 w-3/4 rounded-lg bg-slate-100" />
              <div className="h-8 w-40 rounded-lg bg-slate-100" />
              <div className="space-y-2 pt-2">
                <div className="h-3 w-full rounded bg-slate-100" />
                <div className="h-3 w-11/12 rounded bg-slate-100" />
                <div className="h-3 w-2/3 rounded bg-slate-100" />
              </div>
              <div className="grid grid-cols-2 gap-3 pt-4">
                <div className="h-12 rounded-xl bg-slate-100" />
                <div className="h-12 rounded-xl bg-slate-100" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
