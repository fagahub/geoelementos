"use client";

import { Logo } from "@/components/logo";

export function Footer() {
  return (
    <footer
      id="contacto"
      className="scroll-mt-24 border-t border-teal-100 bg-gradient-to-b from-[#fdf4ff] to-[#ecfeff]"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div className="space-y-3">
            <Logo />
            <p className="text-sm font-medium leading-relaxed text-teal-900/75">
              Tienda de regalos kawaii en Chile. Encuentra piezas únicas y
              tiernas para ti o para regalar 💖
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-extrabold uppercase tracking-widest text-violet-700">
              Enlaces
            </h3>
            <ul className="space-y-2 text-sm font-semibold text-teal-900/80">
              <li>
                <a
                  href="#inicio"
                  className="rounded-lg hover:text-[#0d9488] hover:underline"
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#productos"
                  className="rounded-lg hover:text-[#0d9488] hover:underline"
                >
                  Catálogo
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-extrabold uppercase tracking-widest text-pink-600">
              Contacto
            </h3>
            <address className="not-italic text-sm font-semibold text-teal-900/80">
              <p>Geoelementos SpA</p>
              <p>Chile</p>
              <p className="mt-2">
                <a
                  href="mailto:geoelementos@gmail.com"
                  className="rounded-lg text-[#0d9488] hover:underline"
                >
                  geoelementos@gmail.com
                </a>
              </p>
              <p className="mt-2">
                <a
                  href="tel:+56964239676"
                  className="rounded-lg text-[#0d9488] hover:underline"
                >
                  +56 9 6423 9676
                </a>
              </p>
              <p className="mt-2">
                <a
                  href="https://instagram.com/geoelementoschile"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg text-[#0d9488] hover:underline"
                >
                  @geoelementoschile
                </a>
              </p>
            </address>
          </div>
        </div>

        <p className="mt-10 text-center text-xs font-medium text-teal-800/60">
          © {new Date().getFullYear()} Geoelementos SpA. Todos los derechos
          reservados.
        </p>
      </div>
    </footer>
  );
}
