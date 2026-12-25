import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { Toaster } from "sonner";
import "@/App.css";
import { CartProvider, useCart } from "@/context/CartContext";
import { AnnouncementBar, Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { EditorialMarquee } from "@/components/EditorialMarquee";
import { ProductGrid } from "@/components/ProductGrid";
import { ProductModal } from "@/components/ProductModal";
import { CartDrawer } from "@/components/CartDrawer";
import { Mission } from "@/components/Mission";
import { Sizing } from "@/components/Sizing";
import { Footer } from "@/components/Footer";
import { lenisRef } from "@/lib/scroll";

const Store = () => {
  const [productId, setProductId] = useState(null);
  const { open } = useCart();
  const closeModal = useCallback(() => setProductId(null), []);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.25, smoothWheel: true });
    lenisRef.current = lenis;
    let raf;
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); lenisRef.current = null; };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (open || productId) lenis.stop();
    else lenis.start();
  }, [open, productId]);

  return (
    <div className="grain min-h-screen bg-[#0D0D0D] text-[#F2EFE9]">
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <EditorialMarquee />
        <ProductGrid onOpen={setProductId} />
        <Mission />
        <Sizing />
      </main>
      <Footer />
      <ProductModal productId={productId} onClose={closeModal} />
      <CartDrawer />
      <Toaster position="bottom-left" theme="dark" toastOptions={{ style: { background: "#161616", border: "1px solid #262626", color: "#F2EFE9", borderRadius: 0, fontFamily: "Space Grotesk" } }} />
    </div>
  );
};

export default function App() {
  return (
    <CartProvider>
      <Store />
    </CartProvider>
  );
}
