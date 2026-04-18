import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/navbar";
import { CartDrawer } from "@/components/cart-drawer";
import { CategoryProducts } from "@/components/category-products";
import { Footer } from "@/components/footer";
import { WhatsAppFab } from "@/components/whatsapp-fab";
import {
  categories,
  getCategoryBySlug,
  getProductsByCategory,
} from "@/lib/catalog";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) notFound();

  const categoryProducts = getProductsByCategory(category.slug);

  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="flex-1">
        <section className="border-b border-teal-100/70 bg-gradient-to-b from-[#ecfeff] via-[#f5f3ff] to-white py-10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.14em] text-violet-600">
                Catálogo por categoría
              </p>
              <h1 className="mt-1 text-2xl font-extrabold text-teal-950 sm:text-3xl">
                {category.name}
              </h1>
            </div>
            <Link
              href="/#categorias"
              className="rounded-full bg-gradient-to-r from-[#2DD4BF] via-fuchsia-400 to-pink-400 px-5 py-2.5 text-sm font-extrabold text-white shadow-md transition duration-300 hover:-translate-y-0.5"
            >
              ← Volver a categorías
            </Link>
          </div>
        </section>
        <CategoryProducts
          title={category.name}
          emoji={category.emoji}
          products={categoryProducts}
        />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}

