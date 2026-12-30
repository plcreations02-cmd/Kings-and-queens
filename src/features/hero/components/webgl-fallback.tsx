"use client";

export function WebGLFallback() {
  return (
    <div
      aria-label="Architectural scene preview"
      className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#6d8296] via-[#8ea1b2] to-[#34424f]"
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-[16%] mx-auto flex max-w-4xl items-end justify-center gap-4 px-8">
        {[0, 1, 2].map((w) => (
          <div
            key={w}
            className={`w-1/3 rounded-t-sm border-4 border-slate-200/80 bg-slate-800/70 p-3 shadow-2xl ${
              w === 1 ? "h-56" : "h-64"
            }`}
          >
            <div className="grid h-full grid-cols-2 gap-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-sm bg-amber-200/70 shadow-[0_0_14px_rgba(251,191,36,0.35)]"
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
