import { useState } from "react";
import { NavLink } from "react-router-dom";

export function Nav({ children }) {
  const [isOpen, setOpen] = useState(false);
  return (
    <div className="relative z-30">
      <button type="button" aria-label={isOpen ? "Close navigation" : "Open navigation"} aria-expanded={isOpen}
        onClick={() => setOpen((open) => !open)}
        className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600">
        <span className="text-xl leading-none">{isOpen ? "×" : "☰"}</span>
      </button>
      {isOpen && <button aria-label="Close menu" className="fixed inset-0 -z-10 cursor-default bg-slate-900/10" onClick={() => setOpen(false)} />}
      <nav className={`absolute right-0 top-14 flex w-52 origin-top-right flex-col gap-1 rounded-2xl border border-slate-100 bg-white p-2 shadow-xl transition-all duration-150 ${isOpen ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0"}`}>
        {children || <NavLink to="/about" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-700">About Quizuro</NavLink>}
        {Array.isArray(children) ? children : null}
      </nav>
    </div>
  );
}