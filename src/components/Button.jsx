export function Button({ id, disabled, text, selected, size, fontWeight, shadow, handle, scale, bg, hover }) {
  return (
    <button id={id} type="button" onClick={handle} disabled={disabled}
      className={`flex min-h-11 items-center justify-center rounded-xl border px-4 py-2.5 text-sm transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-45 ${size || "w-full"} ${fontWeight || "font-medium"} ${shadow || ""} ${scale || "active:scale-[.98]"} ${selected ? "border-indigo-500 bg-indigo-50 text-indigo-800 ring-2 ring-indigo-100" : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/60"} ${bg ? "bg-indigo-600 text-white hover:bg-indigo-700" : ""} ${hover ? "hover:-translate-y-0.5" : ""}`}>
      {text}
    </button>
  );
}