import { useContext } from "react";
import { AppContext } from "../context/Appcontext";
import { Logo } from "../components/Logo";
import { Nav } from "../components/Nav";
import { NavLink } from "react-router-dom";

export default function Leaderboard() {
  const { score, questionLength, username } = useContext(AppContext);
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-5 py-7 sm:px-8">
      <header className="mb-10 flex items-center justify-between"><Logo /><Nav><NavLink to="/">Home</NavLink><NavLink to="/about">About</NavLink></Nav></header>
      <section className="mx-auto w-full max-w-xl rounded-[28px] border border-slate-200 bg-white p-8 text-center shadow-xl shadow-slate-200/60 sm:p-12">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-amber-50 text-3xl">🏅</span>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[2px] text-indigo-600">A little friendly competition</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Leaderboard</h1>
        <p className="mt-3 text-sm leading-7 text-slate-500">A shared leaderboard is coming soon. For now, celebrate your latest result and keep improving.</p>
        {score !== null && <div className="mt-7 rounded-2xl bg-indigo-50 p-5"><p className="text-xs text-indigo-500">Your latest attempt · {username}</p><p className="mt-1 text-3xl font-bold text-indigo-800">{score} <span className="text-base font-medium text-indigo-400">/ {questionLength}</span></p></div>}
        <NavLink to="/" className="mt-7 inline-flex min-h-11 items-center rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white hover:bg-indigo-700">Take another quiz</NavLink>
      </section>
    </main>
  );
}