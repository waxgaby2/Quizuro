export function ErrorState({ onRetry }) {
  return (
    <div className="mx-auto flex w-full max-w-xl flex-col items-center rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center shadow-sm">
      <span className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-rose-50 text-2xl">!</span>
      <h2 className="text-xl font-bold text-slate-900">We couldn't load the questions</h2>
      <p className="mb-6 mt-2 max-w-sm text-sm leading-6 text-slate-500">Please check your internet connection and try again. Your quiz will be ready when the questions load.</p>
      <button type="button" onClick={onRetry} className="min-h-11 rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white transition hover:bg-indigo-700">Try again</button>
    </div>
  );
}