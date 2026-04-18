"use client";

import { useCart } from "@/context/cart-context";
import { formatCLP } from "@/lib/format-clp";
import type { Product } from "@/lib/catalog";

type CategoryProductsProps = {
  title: string;
  emoji: string;
  products: Product[];
};

export function CategoryProducts({
  title,
  emoji,
  products,
}: CategoryProductsProps) {
  const { addToCart } = useCart();

  return (
    <section className="border-b border-teal-100/60 bg-gradient-to-b from-white to-[#ecfeff]/80 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="text-4xl" aria-hidden>
            {emoji}
          </p>
          <h1 className="mt-3 text-3xl font-extrabold text-teal-950 sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 text-base font-medium text-teal-900/70 sm:text-lg">
            Productos seleccionados para una experiencia kawaii en cada detalle.
          </p>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <li key={p.id}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border-2 border-teal-100/80 bg-white shadow-[0_8px_30px_rgba(15,118,110,0.08)] transition duration-300 ease-out hover:-translate-y-1 hover:border-pink-200 hover:shadow-[0_18px_48px_rgba(192,132,252,0.18)]">
                <div className="relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-teal-50 via-violet-50 to-pink-50">
                  <span
                    className="select-none text-7xl transition duration-300 ease-out group-hover:scale-110 group-hover:-rotate-6 sm:text-8xl"
                    role="img"
                    aria-hidden
                  >
                    {p.emoji}
                  </span>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                  <h2 className="text-xl font-extrabold text-teal-950">{p.name}</h2>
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
                      Agregar al carrito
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

