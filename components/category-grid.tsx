"use client";

import Link from "next/link";
import { categories } from "@/lib/catalog";

export function CategoryGrid() {
  return (
    <section
      id="categorias"
      className="scroll-mt-24 border-b border-teal-100/60 bg-gradient-to-b from-white to-[#ecfeff]/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold text-teal-950 sm:text-4xl">
            Elige tu categoría kawaii
          </h2>
          <p className="mt-3 text-base font-medium text-teal-900/70 sm:text-lg">
            Explora nuestras 8 categorías y descubre productos únicos para tu
            escritorio y rutina.
          </p>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/categoria/${category.slug}`}
                className="group block h-full rounded-3xl border-2 border-teal-100/80 bg-white p-5 shadow-[0_8px_30px_rgba(15,118,110,0.08)] transition duration-300 ease-out hover:-translate-y-1 hover:border-pink-200 hover:shadow-[0_18px_48px_rgba(192,132,252,0.18)]"
              >
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-50 via-violet-50 to-pink-50 text-3xl transition duration-300 group-hover:scale-110">
                  <span aria-hidden>{category.emoji}</span>
                </div>
                <h3 className="text-xl font-extrabold text-teal-950">
                  {category.name}
                </h3>
                <p className="mt-2 text-sm font-medium leading-relaxed text-teal-900/70">
                  {category.description}
                </p>
                <p className="mt-4 text-sm font-extrabold text-[#0d9488]">
                  Ver productos →
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

