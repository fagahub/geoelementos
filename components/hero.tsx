"use client";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-teal-100/60 bg-gradient-to-b from-[#ecfeff] via-[#f5f3ff] to-[#fdf2f8]"
    >
      <div
        className="pointer-events-none absolute -left-20 top-10 h-48 w-48 rounded-full bg-[#2DD4BF]/25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-pink-200/40 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-200/30 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 py-16 text-center sm:px-6 sm:py-24">
        <p className="rounded-full border border-pink-200/80 bg-white/70 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-violet-600 shadow-sm">
          🌸 El universo kawaii que estabas buscando 🌸
        </p>

        <div className="max-w-3xl space-y-5">
          <h1 className="text-4xl font-extrabold leading-tight text-teal-950 drop-shadow-sm sm:text-5xl md:text-6xl">
            Tu universo kawaii favorito 🌸
          </h1>
          <p className="text-lg font-medium text-teal-900/75 sm:text-xl">
            Encuentra el regalo perfecto con la ternura que mereces ✨
          </p>
        </div>

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-5">
          <a
            href="#categorias"
            className="inline-flex min-h-12 min-w-[200px] items-center justify-center rounded-full bg-gradient-to-r from-[#2DD4BF] via-fuchsia-400 to-pink-400 px-8 text-base font-extrabold text-white shadow-[0_10px_30px_rgba(45,212,191,0.35)] ring-2 ring-white/40 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(244,114,182,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
          >
            Ver categorías
          </a>
          <a
            href="#contacto"
            className="inline-flex min-h-12 min-w-[200px] items-center justify-center rounded-full border-2 border-pink-200/80 bg-white/90 px-8 text-base font-extrabold text-violet-800 shadow-md transition duration-300 hover:-translate-y-0.5 hover:border-[#2DD4BF] hover:bg-teal-50 hover:shadow-[0_14px_40px_rgba(192,132,252,0.18)]"
          >
            Escribirnos
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-sm font-semibold text-teal-800/90">
          <span className="rounded-2xl bg-white/80 px-4 py-2 shadow-sm ring-1 ring-teal-100">
            Envíos a todo Chile
          </span>
          <span className="rounded-2xl bg-pink-50/90 px-4 py-2 shadow-sm ring-1 ring-pink-100">
            Empresa chilena
          </span>
          <span className="rounded-2xl bg-violet-50/90 px-4 py-2 shadow-sm ring-1 ring-violet-100">
            Empaque regalo
          </span>
        </div>
      </div>
    </section>
  );
}
