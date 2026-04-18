"use client";

import { products } from "@/lib/products";
import { formatCLP } from "@/lib/format-clp";
import { useCart } from "@/context/cart-context";

const categoryLabel: Record<string, string> = {
  libreta: "Libreta",
  goma: "Goma",
  alcancia: "Alcancía",
  cosmetiquero: "Cosmetiquero",
  peluche: "Peluche",
  tijera: "Tijeras",
  llavero: "Llavero",
};

export function ProductGrid() {
  const { addToCart } = useCart();

  return (
    <section
      id="productos"
      className="scroll-mt-24 border-b border-teal-100/60 bg-gradient-to-b from-white to-[#ecfeff]/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold text-teal-950 sm:text-4xl">
            Nuestros favoritos kawaii
          </h2>
          <p className="mt-3 text-base font-medium text-teal-900/70 sm:text-lg">
            Libretas para soñar y lápices de colores pastel. Añade al carrito y
            arma tu kit perfecto.
          </p>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <li key={p.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border-2 border-teal-100/80 bg-white shadow-[0_8px_30px_rgba(15,118,110,0.08)] transition duration-300 ease-out hover:-translate-y-1 hover:rotate-[0.15deg] hover:border-pink-200 hover:shadow-[0_18px_48px_rgba(192,132,252,0.18)]">
                <div className="relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-teal-50 via-violet-50 to-pink-50">
                  <span
                    className="select-none text-7xl transition duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6 sm:text-8xl"
                    role="img"
                    aria-hidden
                  >
                    {p.emoji}
                  </span>
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wide text-violet-700 shadow-sm ring-1 ring-violet-100">
                    {categoryLabel[p.category] ?? "Producto"}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                  <h3 className="text-xl font-extrabold text-teal-950">
                    {p.name}
                  </h3>
                  <p className="flex-1 text-sm font-medium leading-relaxed text-teal-900/70">
                    {p.description}
                  </p>
                  <div className="flex flex-wrap items-end justify-between gap-3 pt-1">
                    <p className="text-2xl font-extrabold text-[#0d9488]">
                      {formatCLP(p.price)}
                    </p>
                    <button
                      type="button"
                      onClick={() => addToCart(p, 1)}
                      className="rounded-full bg-gradient-to-r from-[#2DD4BF] via-fuchsia-400 to-pink-400 px-5 py-2.5 text-sm font-extrabold text-white shadow-[0_10px_22px_rgba(244,114,182,0.22)] ring-2 ring-white/40 transition duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(45,212,191,0.26)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500"
                    >
                      Añadir al carrito
                    </button>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
