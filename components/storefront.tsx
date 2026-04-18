import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { KawaiiBanner } from "@/components/kawaii-banner";
import { CategoryGrid } from "@/components/category-grid";
import { CartDrawer } from "@/components/cart-drawer";
import { Footer } from "@/components/footer";
import { WhatsAppFab } from "@/components/whatsapp-fab";

export function Storefront() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main className="flex-1">
        <Hero />
        <KawaiiBanner />
        <CategoryGrid />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
