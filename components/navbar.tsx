"use client";

import Link from "next/link";
import { useCart } from "@/context/cart-context";

export function Navbar() {
  const { itemCount, openCart } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-teal-100/80 bg-[#ecfeff]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="rounded-2xl outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2DD4BF]"
        >
          <img
            src="/logo.jpg"
            alt="Geoelementos"
            width={80}
            height={80}
            style={{ borderRadius: "50%" }}
            className="h-12 w-12 rounded-2xl object-contain shadow-[0_4px_14px_rgba(45,212,191,0.35)] ring-2 ring-pink-200"
          />
        </Link>

        <nav
          className="hidden items-center gap-6 text-sm font-semibold text-teal-900/80 md:flex"
          aria-label="Principal"
        >
          <a
            href="#inicio"
            className="rounded-full px-3 py-1 transition hover:bg-pink-100/80 hover:text-teal-900"
          >
            Inicio
          </a>
          <Link
            href="/#categorias"
            className="rounded-full px-3 py-1 transition hover:bg-violet-100/80 hover:text-teal-900"
          >
            Categorías
          </Link>
          <a
            href="#contacto"
            className="rounded-full px-3 py-1 transition hover:bg-teal-100 hover:text-teal-900"
          >
            Contacto
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCart}
            className="relative flex items-center gap-2 rounded-full border-2 border-pink-200 bg-gradient-to-r from-white via-white to-pink-50 px-4 py-2 text-sm font-extrabold text-teal-900 shadow-[0_6px_18px_rgba(244,114,182,0.22)] transition duration-300 hover:-translate-y-0.5 hover:border-[#2DD4BF] hover:shadow-[0_12px_30px_rgba(45,212,191,0.25)]"
            aria-label={`Abrir carrito, ${itemCount} artículos`}
          >
            <span className="text-lg" aria-hidden>
              🛒
            </span>
            <span className="hidden sm:inline">Carrito</span>
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#2DD4BF] px-1.5 text-xs font-extrabold text-white shadow-md ring-2 ring-white">
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
