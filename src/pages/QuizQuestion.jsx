import { useNavigate } from "react-router-dom";
import { useEffect, useContext } from "react";
import { LoadQuestion } from "../components/LoadQuestion";
import { Logo } from "../components/Logo";
import { AppContext } from "../context/Appcontext";
import { categories } from "../data/categories";

function QuizQuestion({ setQuizQuestions, setQuizAnswers }) {
  const navigate = useNavigate();
  const { username, category } = useContext(AppContext);
  useEffect(() => {
    if (username === null || username === undefined) navigate("/");
  }, [username, navigate]);

  const selectedCategory = categories.find((item) => item.id === Number(category));

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-4 py-6 sm:px-8">
      <header className="mb-8 flex items-center justify-between">
        <Logo />
        <div className="text-right">
          <p className="text-xs text-slate-400">Playing as</p>
          <p className="text-sm font-semibold text-slate-800">{username}</p>
        </div>
      </header>
      <div className="mb-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-[2px] text-indigo-600">Your challenge</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">{selectedCategory?.name || "Quiz time"}</h1>
      </div>
      <LoadQuestion setQuizQuestions={setQuizQuestions} setQuizAnswers={setQuizAnswers} />
    </main>
  );
}
export default QuizQuestion;