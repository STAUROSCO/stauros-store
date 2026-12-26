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
import { SupportModal } from "@/components/SupportModal";
import { lenisRef } from "@/lib/scroll";

export default function App() {
  const [productId, setProductId] = useState(null);
  const closeModal = useCallback(() => setProductId(null), []);
  const [support, setSupport] = useState(false);
  const openSupport = useCallback(() => setSupport(true), []);
  const closeSupport = useCallback(() => setSupport(false), []);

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
    if (productId || support) lenis.stop();
    else lenis.start();
  }, [productId, support]);

  return (
    <div className="grain min-h-screen bg-[#0D0D0D] text-[#F2EFE9]">
      <AnnouncementBar />
      <Header onSupport={openSupport} />
      <main>
        <Hero />
        <EditorialMarquee />
        <ProductGrid onOpen={setProductId} />
        <Mission />
      </main>
      <Footer onSupport={openSupport} />
      <ProductModal productId={productId} onClose={closeModal} />
      <SupportModal open={support} onClose={closeSupport} />
    </div>
  );
}
