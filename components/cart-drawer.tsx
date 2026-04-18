"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { formatCLP } from "@/lib/format-clp";
import { useCart } from "@/context/cart-context";

export function CartDrawer() {
  const {
    lines,
    isOpen,
    closeCart,
    setQuantity,
    removeLine,
    clearCart,
    subtotal,
  } = useCart();
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkoutMessage, setCheckoutMessage] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const canCheckout =
    lines.length > 0 && customerName.trim() !== "" && customerEmail.trim() !== "";

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, closeCart]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  async function handleCheckout() {
    if (!canCheckout || isSubmitting) return;
    const now = new Date();
    const orderNumber = `GEO-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
    setIsSubmitting(true);
    setCheckoutError(null);
    setCheckoutMessage(null);

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName: customerName.trim(),
          customerEmail: customerEmail.trim(),
          orderNumber,
          total: subtotal,
          products: lines.map((line) => ({
            name: line.product.name,
            price: line.product.price,
            quantity: line.quantity,
          })),
        }),
      });

      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setCheckoutError(data.error ?? "No se pudo confirmar tu compra.");
        return;
      }

      setCheckoutMessage(
        `¡Compra confirmada! Enviamos tu correo al ${customerEmail.trim()} con el pedido ${orderNumber}.`,
      );
      clearCart();
      setCustomerName("");
      setCustomerEmail("");
    } catch {
      setCheckoutError("Hubo un problema de conexión al enviar el correo.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-teal-950/30 backdrop-blur-[2px]"
        onClick={closeCart}
        aria-label="Cerrar carrito"
      />
      <aside className="relative flex h-full w-full max-w-md flex-col border-l-4 border-pink-200 bg-[#fff7fb] shadow-[-12px_0_40px_rgba(15,118,110,0.12)] motion-safe:animate-[cartIn_220ms_ease-out]">
        <div className="flex items-center justify-between border-b border-pink-100 bg-white/90 px-5 py-4">
          <h2 id="cart-title" className="text-lg font-extrabold text-teal-950">
            Tu carrito
          </h2>
          <button
            type="button"
            onClick={closeCart}
            className="rounded-full border-2 border-teal-100 bg-teal-50 px-3 py-1 text-sm font-bold text-teal-900 transition hover:bg-pink-100"
          >
            Cerrar
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          {lines.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-violet-200 bg-violet-50/50 p-6 text-center text-sm font-semibold text-violet-800">
              Aún no hay productos. ¡Explora la tienda y agrega algo kawaii!
            </p>
          ) : (
            <ul className="space-y-3">
              {lines.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="flex gap-3 rounded-2xl border-2 border-teal-100 bg-white p-3 shadow-sm"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-teal-50 to-pink-50">
                    {product.imageSrc ? (
                      <Image
                        src={product.imageSrc}
                        alt={product.name}
                        width={56}
                        height={56}
                        className="h-full w-full object-cover"
                        sizes="56px"
                      />
                    ) : (
                      <span className="text-2xl" aria-hidden>
                        {product.emoji}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-teal-950">{product.name}</p>
                    <p className="text-sm font-semibold text-teal-700/80">
                      {formatCLP(product.price)} c/u
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <div
                        className="inline-flex items-center rounded-full border-2 border-teal-100 bg-teal-50/50 p-1"
                        aria-label={`Cantidad de ${product.name}`}
                      >
                        <button
                          type="button"
                          onClick={() => setQuantity(product.id, quantity - 1)}
                          disabled={quantity <= 1}
                          className="h-9 w-9 rounded-full bg-white text-lg font-extrabold text-teal-900 shadow-sm ring-1 ring-teal-100 transition hover:bg-pink-50 disabled:cursor-not-allowed disabled:opacity-50"
                          aria-label={`Disminuir cantidad de ${product.name}`}
                        >
                          −
                        </button>
                        <span className="min-w-10 px-2 text-center text-sm font-extrabold text-teal-950">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setQuantity(product.id, quantity + 1)}
                          className="h-9 w-9 rounded-full bg-white text-lg font-extrabold text-teal-900 shadow-sm ring-1 ring-teal-100 transition hover:bg-pink-50"
                          aria-label={`Aumentar cantidad de ${product.name}`}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeLine(product.id)}
                        className="text-xs font-extrabold text-pink-600 underline-offset-2 hover:underline"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                  <p className="shrink-0 text-sm font-extrabold text-teal-800">
                    {formatCLP(product.price * quantity)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-pink-100 bg-white/95 p-5 shadow-[0_-8px_24px_rgba(244,114,182,0.08)]">
          <div className="mb-4 flex items-center justify-between text-teal-950">
            <span className="text-sm font-bold uppercase tracking-wide text-teal-800/80">
              Subtotal
            </span>
            <span className="text-xl font-extrabold text-[#0f766e]">
              {formatCLP(subtotal)}
            </span>
          </div>
          <p className="mb-4 text-xs font-medium text-teal-800/70">
            Demo: no se procesa pago. El carrito se vacía al recargar la página.
          </p>
          <div className="mb-4 space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wide text-teal-900/70">
              Nombre del cliente
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ej: Camila Rojas"
                className="mt-1 w-full rounded-xl border-2 border-teal-100 bg-white px-3 py-2 text-sm font-semibold text-teal-900 outline-none focus:border-[#2DD4BF]"
              />
            </label>
            <label className="block text-xs font-bold uppercase tracking-wide text-teal-900/70">
              Correo de confirmación
              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="cliente@email.com"
                className="mt-1 w-full rounded-xl border-2 border-teal-100 bg-white px-3 py-2 text-sm font-semibold text-teal-900 outline-none focus:border-[#2DD4BF]"
              />
            </label>
          </div>
          {checkoutError && (
            <p className="mb-3 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
              {checkoutError}
            </p>
          )}
          {checkoutMessage && (
            <p className="mb-3 rounded-xl border border-teal-200 bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-800">
              {checkoutMessage}
            </p>
          )}
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={handleCheckout}
              disabled={!canCheckout || isSubmitting}
              className="flex-1 rounded-full bg-[#2DD4BF] py-3 text-sm font-extrabold text-teal-950 shadow-[0_12px_28px_rgba(45,212,191,0.35)] ring-2 ring-white/40 transition duration-300 enabled:hover:-translate-y-0.5 enabled:hover:bg-teal-400 enabled:hover:shadow-[0_16px_36px_rgba(45,212,191,0.45)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? "Enviando confirmación..." : "Proceder al pago"}
            </button>
            <button
              type="button"
              onClick={clearCart}
              disabled={lines.length === 0}
              className="rounded-full border-2 border-violet-200 bg-violet-50 px-4 py-3 text-sm font-bold text-violet-900 transition hover:border-pink-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Vaciar
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
