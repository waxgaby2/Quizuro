export function Modal({ children }) {
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="time-up-title" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl border border-white/70 bg-white p-7 text-center shadow-2xl sm:p-9">
        <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-amber-50 text-2xl">⏱</span>
        <h2 id="time-up-title" className="text-2xl font-bold text-slate-900">Time's up!</h2>
        <p className="mb-6 mt-2 text-sm leading-6 text-slate-500">Your time has ended. Submit your answers to see how you did.</p>
        {children}
      </div>
    </div>
  );
}