import { Nav } from "../components/Nav";
import { NavLink } from "react-router-dom";
import { Logo } from "../components/Logo";

export default function About() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-5 py-7 sm:px-8">
      <header className="mb-10 flex items-center justify-between"><Logo /><Nav><NavLink to="/">Home</NavLink></Nav></header>
      <section className="mx-auto w-full max-w-2xl rounded-[28px] border border-slate-200 bg-white p-7 shadow-[0_24px_70px_-35px_rgba(15,23,42,.25)] sm:p-10">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-50 text-2xl">✦</span>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[2px] text-indigo-600">A little about us</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Learning should feel like play.</h1>
        <p className="mt-5 leading-8 text-slate-500">Quizuro is a simple, interactive quiz experience designed to help you test your knowledge, discover new topics, and learn at your own pace.</p>
        <div className="my-7 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-slate-50 p-4"><p className="font-semibold text-slate-800">A focused challenge</p><p className="mt-1 text-sm leading-6 text-slate-500">Timed multiple-choice rounds keep each quiz lively and focused.</p></div>
          <div className="rounded-2xl bg-slate-50 p-4"><p className="font-semibold text-slate-800">Learn from results</p><p className="mt-1 text-sm leading-6 text-slate-500">See your score, review your answers, and spot what to revisit.</p></div>
        </div>
        <p className="text-sm leading-7 text-slate-500">Built with React, Quizuro is a hands-on project exploring component-based UI, state management, API integration, and interactive user experiences.</p>
        <NavLink to="/" className="mt-8 inline-flex min-h-11 items-center rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white transition hover:bg-indigo-700">Let's play →</NavLink>
      </section>
      <footer className="mt-auto pt-10 text-center text-xs text-slate-400">Quizuro · Think · Play · Learn</footer>
    </main>
  );
}