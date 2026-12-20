import { useContext, useEffect } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import { AppContext } from "../context/Appcontext";
import { Logo } from "../components/Logo";
import { Nav } from "../components/Nav";

export default function Review({ questions, answers }) {
  const navigate = useNavigate();
  const { score } = useContext(AppContext);
  useEffect(() => { if (score === null) navigate("/"); }, [navigate, score]);
  const correctCount = questions?.filter((q, i) => q.answer === answers?.[i]).length || 0;

  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl px-5 py-7 sm:px-8">
      <header className="mb-9 flex items-center justify-between"><Logo /><Nav><NavLink to="/result">Your results</NavLink><NavLink to="/">Home</NavLink></Nav></header>
      <div className="mb-7">
        <p className="text-xs font-semibold uppercase tracking-[2px] text-indigo-600">Learn from every attempt</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Answer review</h1>
        <p className="mt-2 text-sm text-slate-500">You got {correctCount} out of {questions?.length || 0} questions right. Here is how you did.</p>
      </div>
      <div className="space-y-4">
        {questions?.map((q, i) => {
          const isCorrect = q.answer === answers?.[i];
          return (
            <article key={i} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-4 flex items-start gap-3">
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm font-bold ${isCorrect ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"}`}>{i + 1}</span>
                <h2 className="pt-1 text-base font-semibold leading-relaxed text-slate-900">{q.question}</h2>
                <span className={`ml-auto shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${isCorrect ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-600"}`}>{isCorrect ? "Correct" : "Incorrect"}</span>
              </div>
              <div className="grid gap-2 pl-11 text-sm sm:grid-cols-2">
                <p className="rounded-lg bg-slate-50 p-3 text-slate-500">Your answer <strong className="mt-1 block break-words text-slate-800">{answers?.[i] || "Not answered"}</strong></p>
                <p className="rounded-lg bg-emerald-50/70 p-3 text-slate-500">Correct answer <strong className="mt-1 block break-words text-emerald-800">{q.answer}</strong></p>
              </div>
            </article>
          );
        })}
      </div>
      <div className="py-8 text-center"><button onClick={() => navigate("/")} className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700">Back to home</button></div>
    </main>
  );
}