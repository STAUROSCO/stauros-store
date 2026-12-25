import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { toast } from "sonner";
import { TeePlaceholder } from "@/components/TeePlaceholder";
import { SizePills } from "@/components/ProductCard";
import { useCart } from "@/context/CartContext";
import { findProduct, money, SPECS } from "@/data/products";
import { EASE } from "@/lib/scroll";

const Body = ({ product, onClose }) => {
  const [side, setSide] = useState("back");
  const [size, setSize] = useState(null);
  const { add, setOpen } = useCart();
  const addToCart = () => {
    if (!size) return toast("Select a size first");
    add(product.id, size);
    onClose();
    setOpen(true);
  };
  return (
    <div className="grid md:grid-cols-2">
      <div className="relative">
        <TeePlaceholder product={product} side={side} className="aspect-[4/5] w-full" />
        <div className="absolute bottom-4 left-4 flex border border-[#262626] bg-[#0D0D0D]/80 backdrop-blur">
          {["front", "back"].map((s) => (
            <button key={s} data-testid={`modal-toggle-${s}`} onClick={() => setSide(s)} className={`px-4 py-2 font-mono-s text-[11px] tracking-[0.3em] uppercase ${side === s ? "bg-[#F2EFE9] text-[#0D0D0D]" : "text-[#F2EFE9]"}`}>{s}</button>
          ))}
        </div>
      </div>
      <div data-lenis-prevent className="p-6 sm:p-10 flex flex-col gap-7 md:max-h-[86vh] md:overflow-y-auto">
        <div>
          <p className="font-mono-s text-xs tracking-[0.3em] text-[#8C8C8C]">DROP 01 — {product.no} · {product.plate}</p>
          <h3 data-testid="modal-product-title" className="font-serif-sharp font-semibold text-2xl sm:text-3xl mt-3">{product.title}</h3>
          <p className="text-lg mt-2" data-testid="modal-product-price">{money(product.price)}</p>
        </div>
        <blockquote className="border-l border-[#F2EFE9] pl-5">
          <p className="font-display text-xl sm:text-2xl leading-snug">"{product.verse}"</p>
          <cite className="block not-italic font-mono-s text-xs tracking-[0.25em] text-[#8C8C8C] mt-2">{product.citation.toUpperCase()} · BACK PRINT</cite>
        </blockquote>
        <p className="text-sm text-[#F2EFE9]/80 leading-relaxed">
          "{product.verse}" ({product.citation}) back print with a Gustave Doré engraving, plus the gothic cross logo on the left chest.
        </p>
        <div>
          <p className="text-xs tracking-[0.25em] text-[#8C8C8C] mb-3">SELECT SIZE {size && <span className="text-[#F2EFE9]">— {size}</span>}</p>
          <SizePills value={size} onChange={setSize} prefix="modal" large />
        </div>
        <ul className="border-t border-[#262626]">
          {SPECS.map((s) => (
            <li key={s} className="flex items-center gap-3 py-3 border-b border-[#262626] text-sm"><Check className="w-4 h-4 text-[#8C8C8C]" />{s}</li>
          ))}
        </ul>
        <button data-testid="modal-add-to-cart" onClick={addToCart} className="bg-[#F2EFE9] text-[#0D0D0D] border border-[#F2EFE9] py-4 text-xs font-semibold tracking-[0.3em] transition-colors duration-300 hover:bg-transparent hover:text-[#F2EFE9]">
          {size ? `ADD TO CART — ${money(product.price)}` : "SELECT A SIZE"}
        </button>
      </div>
    </div>
  );
};

export const ProductModal = ({ productId, onClose }) => {
  const product = productId ? findProduct(productId) : null;
  useEffect(() => {
    if (!product) return undefined;
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [product, onClose]);
  return (
    <AnimatePresence>
      {product && (
        <motion.div data-testid="product-modal" className="fixed inset-0 z-50 flex items-end md:items-center justify-center md:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} data-testid="product-modal-backdrop" />
          <motion.div data-lenis-prevent initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: 0.6, ease: EASE }} className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto md:overflow-hidden bg-[#0D0D0D] border border-[#262626]">
            <button data-testid="product-modal-close" onClick={onClose} className="absolute right-3 top-3 z-10 border border-[#262626] bg-[#0D0D0D] p-2 hover:border-[#F2EFE9]" aria-label="Close"><X className="w-4 h-4" /></button>
            <Body key={product.id} product={product} onClose={onClose} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
