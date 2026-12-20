import { useState, useEffect, useContext } from "react";
import { Button } from "./Button";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/Appcontext";
import { ProgressBar } from "./ProgressBar";
import { Timer } from "./Timer";
import { Modal } from "./Modal";
import { useQuery } from "@tanstack/react-query";
import { fetchQuestions } from "../api/questions";
import { QuizLoading } from "./QuizLoading";
import { ErrorState } from "./ErrorState";
import { motion, AnimatePresence } from "framer-motion";

export function LoadQuestion({ setQuizQuestions, setQuizAnswers }) {
  const { category, quizTimer } = useContext(AppContext);
  const { data: question = [], isLoading, error, refetch } = useQuery({
    queryKey: ["questions", category], queryFn: () => fetchQuestions(category),
    enabled: !!category, retry: 2, refetchOnWindowFocus: false, refetchOnMount: true, staleTime: 0,
  });
  const [number, setNumber] = useState(0);
  const [selectedAnswer, setAnswer] = useState(null);
  const [answers, setAnswers] = useState({});
  const [isChosen, setChosen] = useState(false);
  const [width, setWidth] = useState(0);
  const navigate = useNavigate();
  const { setScore, setQuestionLength } = useContext(AppContext);
  const [showModal, setShowModal] = useState(false);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [showWarning, setShowWarning] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function submitQuiz(finalAnswers = answers) {
    if (!question.length || submitted) return;
    setSubmitted(true);
    setShowModal(false);
    setQuizAnswers(finalAnswers);
    setQuizQuestions(question);
    setScore(question.filter((q, i) => q.answer === finalAnswers[i]).length);
    setQuestionLength(question.length);
    navigate("/result");
  }
  function handleNext() {
    const newAnswers = { ...answers, [number]: selectedAnswer };
    setAnswers(newAnswers);
    if (number === question.length - 1) return submitQuiz(newAnswers);
    if (!selectedAnswer) { setChosen(true); return; }
    setNumber((prev) => prev + 1);
    setAnswer(null);
    setChosen(false);
  }
  function handlePrev() {
    if (number <= 0) return;
    setNumber((prev) => prev - 1);
    setChosen(false);
  }
  function handleSelect(option) {
    setAnswer(option);
    setAnswers((prev) => ({ ...prev, [number]: option }));
    setChosen(false);
  }

  useEffect(() => { setAnswer(answers[number] || null); }, [number]);
  useEffect(() => { setWidth(question.length ? ((number + 1) / question.length) * 100 : 0); }, [number, question.length]);
  useEffect(() => { if (quizTimer === 0 && question.length && !submitted) setShowModal(true); }, [quizTimer, question.length, submitted]);
  useEffect(() => {
    if (!category) navigate("/");
  }, [category, navigate]);
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden && !submitted) { setTabSwitchCount((prev) => prev + 1); setShowWarning(true); }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [submitted]);
  useEffect(() => {
    if (tabSwitchCount >= 3 && !submitted) submitQuiz({ ...answers, [number]: selectedAnswer });
  }, [tabSwitchCount]);

  if (isLoading) return <QuizLoading />;
  if (error) return <ErrorState onRetry={refetch} />;
  if (!question.length) return <ErrorState onRetry={refetch} />;

  return (
    <section className="mx-auto w-full max-w-3xl">
      {showWarning && <div role="status" className="mb-4 flex items-start justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        <span>⚠️ Stay on this page during your challenge. Three tab switches will submit your quiz.</span>
        <button type="button" onClick={() => setShowWarning(false)} className="font-bold">×</button>
      </div>}
      <div className="mb-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <div><p className="text-xs text-slate-400">QUESTION</p><p className="mt-0.5 text-lg font-bold text-slate-900">{String(number + 1).padStart(2, "0")} <span className="text-sm font-medium text-slate-400">/ {question.length}</span></p></div>
        <div className="text-right"><p className="text-xs text-slate-400">TIME REMAINING</p><div className="mt-0.5 text-lg font-bold text-slate-800"><Timer /></div></div>
      </div>
      <div className="mb-5"><ProgressBar widthProgress={width} /></div>
      <div className="rounded-[26px] border border-slate-200 bg-white p-5 shadow-[0_18px_55px_-35px_rgba(15,23,42,.28)] sm:p-9">
        <div className="mb-7 flex items-center justify-between gap-3">
          <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-indigo-700">Choose one answer</span>
          <span className="text-xs text-slate-400">{Object.keys(answers).filter((key) => answers[key]).length} answered</span>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={number} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: .16 }}>
            <h2 className="mb-7 text-xl font-semibold leading-relaxed tracking-tight text-slate-900 sm:text-2xl">{question[number]?.question}</h2>
            <div className="grid gap-3">
              {question[number]?.options.map((option, index) => (
                <button key={index} type="button" onClick={() => handleSelect(option)} aria-pressed={selectedAnswer === option}
                  className={`flex min-h-[58px] w-full items-center gap-4 rounded-xl border px-4 py-3 text-left text-sm transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-50/50 ${selectedAnswer === option ? "border-indigo-500 bg-indigo-50 text-indigo-900 ring-2 ring-indigo-100" : "border-slate-200 bg-white text-slate-700"}`}>
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-xs font-bold ${selectedAnswer === option ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-500"}`}>{String.fromCharCode(65 + index)}</span>
                  <span className="flex-1 font-medium leading-relaxed">{option}</span>
                  {selectedAnswer === option && <span className="text-indigo-600">✓</span>}
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
        {isChosen && <p role="alert" className="mt-4 text-sm font-medium text-rose-500">Choose an option before continuing.</p>}
        <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
          <button type="button" onClick={handlePrev} disabled={number === 0 || showModal} className="min-h-11 rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-35">← Previous</button>
          <button type="button" onClick={handleNext} disabled={showModal} className="min-h-11 rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 active:scale-[.98] disabled:opacity-50">{number === question.length - 1 ? "Finish quiz" : "Next question →"}</button>
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-slate-400">Your progress is kept while you move between questions.</p>
      {showModal && <Modal onClose={() => setShowModal(false)}>
        <Button handle={() => submitQuiz({ ...answers, ...(selectedAnswer ? { [number]: selectedAnswer } : {}) })} text="Submit quiz" size="w-auto" />
      </Modal>}
    </section>
  );
}