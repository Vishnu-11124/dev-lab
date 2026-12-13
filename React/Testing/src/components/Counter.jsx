import React, { useState } from "react";

const Counter = () => {
  const [counter, setCounter] = useState(0);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-sm rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
        <h2 className="mb-8 text-center text-2xl font-bold text-white">
          Counter App
        </h2>

        <div className="mb-8 flex h-32 items-center justify-center rounded-xl bg-slate-800">
          <span className="text-6xl font-bold tabular-nums text-indigo-400">
            {counter}
          </span>
        </div>

        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setCounter((p) => p - 1)}
            className="flex-1 rounded-xl bg-rose-500 px-4 py-3 font-semibold text-white transition-all hover:bg-rose-600 active:scale-95"
          >
            − Decrease
          </button>

          <button
            type="button"
            onClick={() => setCounter((p) => p + 1)}
            className="flex-1 rounded-xl bg-indigo-500 px-4 py-3 font-semibold text-white transition-all hover:bg-indigo-600 active:scale-95"
          >
            + Increase
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
