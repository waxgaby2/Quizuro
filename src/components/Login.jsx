import { useState, useContext, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/Appcontext";
import { categories } from "../data/categories";

export function Login({ setName }) {
  const [userName, setUserName] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [categorySearch, setCategorySearch] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { setUsername, setCategory } = useContext(AppContext);
  const filteredCategories = useMemo(() => {
    const term = categorySearch.trim().toLowerCase();
    return categories.filter((item) => item.name.toLowerCase().includes(term));
  }, [categorySearch]);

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
        <div className="mb-3 flex items-center justify-between gap-3">
          <legend className="text-sm font-semibold text-slate-700">Choose your challenge</legend>
          <span className="text-[11px] font-medium text-slate-400">{categories.length} topics</span>
        </div>
        <label htmlFor="category-search" className="sr-only">Search quiz categories</label>
        <input id="category-search" type="search" value={categorySearch} onChange={(e) => setCategorySearch(e.target.value)}
          placeholder="Find a category..." className="mb-3 h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100" />
        <div className="grid max-h-[330px] grid-cols-2 gap-2.5 overflow-y-auto overscroll-contain pr-1 sm:grid-cols-3" aria-label="Quiz categories">
          {filteredCategories.map((category) => {
            const active = selectedCategory === String(category.id);
            return (
              <button key={category.id} type="button" onClick={() => { setSelectedCategory(String(category.id)); setError(""); }}
                aria-pressed={active}
                className={`group min-h-[88px] rounded-xl border p-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${active ? "border-indigo-500 bg-indigo-50 ring-2 ring-indigo-100" : "border-slate-200 bg-white hover:border-indigo-200"}`}>
                <span className={`mb-2 grid h-8 w-8 place-items-center rounded-lg text-lg ${active ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600"}`}>{category.icon}</span>
                <span className="block text-xs font-semibold text-slate-800">{category.name}</span>
                <span className="mt-0.5 block text-[10px] text-slate-400">{category.detail}</span>
              </button>
            );
          })}
        </div>
        {filteredCategories.length === 0 && <p className="rounded-xl bg-slate-50 px-3 py-5 text-center text-sm text-slate-500">No categories match that search.</p>}
      </fieldset>
      {error && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600">{error}</p>}
      <button type="submit" className="group flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-xl active:translate-y-0">
        Start my quiz <span className="text-lg transition-transform group-hover:translate-x-1">→</span>
      </button>
    </form>
  );
}