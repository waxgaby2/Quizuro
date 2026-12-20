export function Logo() {
  return (
    <a href="/" aria-label="Quizuro home" className="inline-flex flex-col items-center gap-1">
      <span className="flex items-center gap-2 text-[30px] sm:text-[34px] font-bold tracking-[-1.8px] text-slate-900">
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-indigo-600 text-xl text-white shadow-lg shadow-indigo-200">Q</span>
        Quizuro<span className="text-indigo-600">.</span>
      </span>
      <span className="text-[10px] font-semibold uppercase tracking-[2.5px] text-slate-400">Think · Play · Learn</span>
    </a>
  );
}