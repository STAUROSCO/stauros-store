import { useCallback, useEffect, useState } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@/App.css";
import { AnnouncementBar, Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { EditorialMarquee } from "@/components/EditorialMarquee";
import { ProductGrid } from "@/components/ProductGrid";
import { ProductModal } from "@/components/ProductModal";
import { Mission } from "@/components/Mission";
import { Footer } from "@/components/Footer";
import { lenisRef } from "@/lib/scroll";

export default function App() {
  const [productId, setProductId] = useState(null);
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
    if (productId) lenis.stop();
    else lenis.start();
  }, [productId]);

  return (
    <div className="grain min-h-screen bg-[#0D0D0D] text-[#F2EFE9]">
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <EditorialMarquee />
        <ProductGrid onOpen={setProductId} />
        <Mission />
      </main>
      <Footer />
      <ProductModal productId={productId} onClose={closeModal} />
    </div>
  );
}
