import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/Appcontext";

const categories = [
  { id: "19", name: "Mathematics", icon: "∑", detail: "Numbers & logic" },
  { id: "22", name: "Geography", icon: "⌖", detail: "Places & the world" },
  { id: "18", name: "Computer", icon: "⌘", detail: "Technology" },
  { id: "21", name: "Sports", icon: "⚽", detail: "Games & records" },
  { id: "17", name: "Science & Nature", icon: "✳", detail: "Explore how things work" },
];

export function Login({ setName }) {
  const [userName, setUserName] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { setUsername, setCategory } = useContext(AppContext);

  function handleStartQuiz(event) {
    event.preventDefault();
    if (!userName.trim()) return setError("Please enter your name to continue.");
    if (!selectedCategory) return setError("Choose a category for your quiz.");
    setUsername(userName.trim());
    setName(userName.trim());
    setCategory(Number(selectedCategory));
    setError("");
    navigate("/quiz");
  }

  return (
    <form onSubmit={handleStartQuiz} className="flex w-full flex-col gap-5">
      <div>
        <label htmlFor="quiz-name" className="mb-2 block text-sm font-semibold text-slate-700">What should we call you?</label>
        <input id="quiz-name" type="text" value={userName} onChange={(e) => { setUserName(e.target.value); setError(""); }}
          placeholder="Enter your name" maxLength={32} autoComplete="given-name"
          className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100" />
      </div>
      <fieldset>
        <legend className="mb-3 text-sm font-semibold text-slate-700">Choose your challenge</legend>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {categories.map((category) => {
            const active = selectedCategory === category.id;
            return (
              <button key={category.id} type="button" onClick={() => { setSelectedCategory(category.id); setError(""); }}
                aria-pressed={active}
                className={`group min-h-[88px] rounded-xl border p-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${active ? "border-indigo-500 bg-indigo-50 ring-2 ring-indigo-100" : "border-slate-200 bg-white hover:border-indigo-200"}`}>
                <span className={`mb-2 grid h-8 w-8 place-items-center rounded-lg text-lg ${active ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600"}`}>{category.icon}</span>
                <span className="block text-xs font-semibold text-slate-800">{category.name}</span>
                <span className="mt-0.5 block text-[10px] text-slate-400">{category.detail}</span>
              </button>
            );
          })}
        </div>
      </fieldset>
      {error && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600">{error}</p>}
      <button type="submit" className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-xl active:translate-y-0">
        Start my quiz <span className="text-lg transition-transform group-hover:translate-x-1">→</span>
      </button>
    </form>
  );
}