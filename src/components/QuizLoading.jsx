export function QuizLoading() {
  return (
    <div className="mx-auto w-full max-w-3xl animate-pulse rounded-[26px] border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
      <div className="mb-7 flex items-center justify-between"><div className="h-10 w-24 skeleton" /><div className="h-10 w-20 skeleton" /></div>
      <div className="mb-8 h-2 w-full skeleton" />
      <div className="mb-8 h-6 w-3/4 skeleton" />
      <div className="space-y-3">{[1,2,3,4].map((item) => <div key={item} className="h-14 w-full skeleton" />)}</div>
      <div className="mt-8 flex justify-between"><div className="h-11 w-28 skeleton" /><div className="h-11 w-32 skeleton" /></div>
    </div>
  );
}