import { useEffect, useContext } from "react";
import { useNavigate, NavLink, useLocation } from "react-router-dom";
import { Logo } from "../components/Logo";
import { Nav } from "../components/Nav";
import { AppContext } from "../context/Appcontext";
import { useQueryClient } from "@tanstack/react-query";

export default function Result({ setQuizAnswers, setQuizQuestions }) {
  const navigate = useNavigate();
  const location = useLocation();
  const queryClient = useQueryClient();
  const { username, questionLength, score, category, setScore, setQuestionLength, setCategory } = useContext(AppContext);
  const percentage = questionLength ? Math.round((score / questionLength) * 100) : 0;
  const passed = percentage >= 50;

  function handleRestart() {
    queryClient.removeQueries({ queryKey: ["questions", category] });
    setQuizAnswers({});
    setQuizQuestions([]);
    setScore(null);
    setQuestionLength(0);
    navigate("/quiz");
  }
  useEffect(() => {
    if (score === null && location.pathname === "/result") navigate("/");
  }, [score, navigate, location.pathname]);

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-5 py-7 sm:px-8">
      <header className="mb-10 flex items-center justify-between"><Logo /><Nav><NavLink to="/" onClick={() => setCategory(null)}>Home</NavLink><NavLink to="/about">About</NavLink></Nav></header>
      <section className="mx-auto w-full max-w-2xl rounded-[28px] border border-slate-200 bg-white p-6 text-center shadow-[0_24px_70px_-35px_rgba(15,23,42,.3)] sm:p-10">
        <div className={`mx-auto mb-5 grid h-16 w-16 place-items-center rounded-2xl text-3xl ${passed ? "bg-emerald-50" : "bg-amber-50"}`}>{passed ? "🏆" : "💪"}</div>
        <p className="text-xs font-semibold uppercase tracking-[2px] text-indigo-600">Quiz completed</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">{passed ? "Great work" : "Good effort"}, {username || "there"}!</h1>
        <p className="mt-2 text-sm text-slate-500">{passed ? "You did a brilliant job. Keep that momentum going." : "Every attempt is progress. Review your answers and try again."}</p>
        <div className="mx-auto my-8 grid max-w-md grid-cols-2 gap-3">
          <div className="rounded-2xl bg-indigo-50 p-5"><p className="text-xs font-semibold uppercase tracking-wider text-indigo-500">Your score</p><p className="mt-2 text-4xl font-bold text-indigo-700">{score}<span className="text-lg text-indigo-400">/{questionLength}</span></p></div>
          <div className="rounded-2xl bg-slate-50 p-5"><p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Accuracy</p><p className="mt-2 text-4xl font-bold text-slate-800">{percentage}<span className="text-lg">%</span></p></div>
        </div>
        <div className="mb-8 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-emerald-400" style={{ width: `${percentage}%` }} /></div>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <button onClick={handleRestart} className="min-h-12 rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700">Play again ↗</button>
          <button onClick={() => navigate("/review")} className="min-h-12 rounded-xl border border-slate-200 px-6 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50">Review answers</button>
          <button onClick={() => navigate("/leaderboard")} className="min-h-12 rounded-xl border border-slate-200 px-6 text-sm font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50">Leaderboard</button>
        </div>
      </section>
      <footer className="mt-auto pt-10 text-center text-xs text-slate-400">Keep learning. Your next best score is one quiz away.</footer>
    </main>
  );
}