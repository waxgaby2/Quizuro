import { Logo } from "../components/Logo.jsx";
import { Login } from "../components/Login.jsx";
import { Nav } from "../components/Nav.jsx";
import { NavLink } from "react-router-dom";

export default function Home({ setName }) {
  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 pb-16 pt-7 sm:px-8 lg:px-12">
      <header className="flex items-center justify-between">
        <Logo />
        <Nav>
          <NavLink to="/about">About Quizuro</NavLink>
        </Nav>
      </header>

      <section className="grid flex-1 items-center gap-12 py-12 lg:grid-cols-[1.05fr_.95fr] lg:py-16">
        <div className="mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-xs font-semibold text-indigo-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            A little challenge goes a long way
          </div>
          <h1 className="mb-5 text-4xl font-bold leading-[1.12] tracking-[-1.8px] text-slate-900 sm:text-5xl lg:text-[58px]">
            Make every question <span className="text-indigo-600">count.</span>
          </h1>
          <p className="mx-auto max-w-lg text-base leading-8 text-slate-500 sm:text-lg lg:mx-0">
            Pick a topic, challenge yourself, and see what you know. A fun little space to learn something new every day.
          </p>
          <div className="mt-9 hidden items-center gap-7 text-left lg:flex">
            <div><p className="text-2xl font-bold text-slate-900">20</p><p className="text-xs text-slate-400">Questions per round</p></div>
            <span className="h-9 w-px bg-slate-200" />
            <div><p className="text-2xl font-bold text-slate-900">3 min</p><p className="text-xs text-slate-400">Timed challenge</p></div>
            <span className="h-9 w-px bg-slate-200" />
            <div><p className="text-2xl font-bold text-slate-900">Instant</p><p className="text-xs text-slate-400">Results & review</p></div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[470px]">
          <div className="absolute -left-5 top-10 h-24 w-24 rounded-full bg-indigo-200/50 blur-2xl" />
          <div className="absolute -right-5 bottom-8 h-28 w-28 rounded-full bg-sky-200/60 blur-2xl" />
          <div className="relative rounded-[30px] border border-white bg-white p-6 shadow-[0_24px_80px_-30px_rgba(30,41,59,.28)] sm:p-9">
            <div className="mb-7 flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[1.8px] text-indigo-600">Ready when you are</p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">Start a quiz</h2>
                <p className="mt-1 text-sm text-slate-400">It only takes a moment to get started.</p>
              </div>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-50 text-2xl">✦</span>
            </div>
            <Login setName={setName} />
            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
              <span>⌁</span> No account needed. Just bring your curiosity.
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-lg sm:block">
            <p className="text-xs font-semibold text-slate-800">Your next personal best</p>
            <p className="mt-1 text-[11px] text-slate-400">One question at a time ✨</p>
          </div>
        </div>
      </section>
      <footer className="flex flex-col items-center justify-between gap-2 border-t border-slate-200/80 pt-5 text-xs text-slate-400 sm:flex-row">
        <span>© {new Date().getFullYear()} Quizuro</span>
        <span>Made for curious minds.</span>
      </footer>
    </main>
  );
}