import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { TeePlaceholder } from "@/components/TeePlaceholder";
import { CrossMark } from "@/components/CrossMark";
import { useCart } from "@/context/CartContext";
import { findProduct, money } from "@/data/products";
import { EASE } from "@/lib/scroll";

const Line = ({ item }) => {
  const { setQty } = useCart();
  const p = findProduct(item.id);
  const key = `${item.id}-${item.size}`;
  return (
    <motion.li layout initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 30 }} data-testid={`cart-item-${key}`} className="flex gap-4 py-5 border-b border-[#262626]">
      <TeePlaceholder product={p} label={false} className="w-20 h-24 shrink-0" />
      <div className="flex-1 flex flex-col justify-between">
        <div className="flex justify-between gap-3">
          <div>
            <p className="font-serif-sharp text-sm font-semibold">{p.title}</p>
            <p className="font-mono-s text-xs text-[#8C8C8C] mt-1">SIZE {item.size} · {p.citation}</p>
          </div>
          <p className="text-sm">{money(p.price * item.qty)}</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center border border-[#262626]">
            <button data-testid={`cart-decrease-${key}`} onClick={() => setQty(item.id, item.size, item.qty - 1)} className="p-2 hover:bg-[#161616]" aria-label="Decrease"><Minus className="w-3 h-3" /></button>
            <span data-testid={`cart-qty-${key}`} className="w-8 text-center text-sm">{item.qty}</span>
            <button data-testid={`cart-increase-${key}`} onClick={() => setQty(item.id, item.size, item.qty + 1)} className="p-2 hover:bg-[#161616]" aria-label="Increase"><Plus className="w-3 h-3" /></button>
          </div>
          <button data-testid={`cart-remove-${key}`} onClick={() => setQty(item.id, item.size, 0)} className="link-underline text-xs tracking-[0.2em] text-[#8C8C8C] hover:text-[#F2EFE9]">REMOVE</button>
        </div>
      </div>
    </motion.li>
  );
};

const Empty = ({ onClose }) => (
  <div data-testid="cart-empty" className="flex-1 flex flex-col items-center justify-center text-center gap-5 px-6">
    <CrossMark className="w-10 h-10 text-[#8C8C8C]" />
    <p className="font-display text-xl">Your cart is empty.</p>
    <button onClick={onClose} data-testid="cart-continue-shopping" className="border border-[#262626] px-6 py-3 text-xs tracking-[0.25em] hover:border-[#F2EFE9]">CONTINUE SHOPPING</button>
  </div>
);

export const CartDrawer = () => {
  const { items, count, subtotal, open, setOpen } = useCart();
  const close = () => setOpen(false);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);
  const checkout = () => toast("Checkout is coming soon", { description: "Orders open when Drop 01 goes live." });
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={close} data-testid="cart-backdrop" />
          <motion.aside data-testid="cart-drawer" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ duration: 0.7, ease: EASE }} className="absolute right-0 top-0 h-full w-full sm:w-[440px] bg-[#111] border-l border-[#262626] flex flex-col">
            <div className="flex items-center justify-between px-6 h-16 border-b border-[#262626]">
              <p className="font-display font-bold tracking-wide">Cart <span className="font-mono-s text-xs text-[#8C8C8C]">({count})</span></p>
              <button data-testid="cart-close" onClick={close} className="border border-[#262626] p-2 hover:border-[#F2EFE9]" aria-label="Close cart"><X className="w-4 h-4" /></button>
            </div>
            {items.length === 0 ? <Empty onClose={close} /> : (
              <>
                <ul data-lenis-prevent className="flex-1 overflow-y-auto px-6">
                  <AnimatePresence initial={false}>{items.map((i) => <Line key={`${i.id}-${i.size}`} item={i} />)}</AnimatePresence>
                </ul>
                <div className="border-t border-[#262626] p-6 space-y-4">
                  <div className="flex justify-between text-sm"><span className="tracking-[0.2em] text-[#8C8C8C]">SUBTOTAL</span><span data-testid="cart-subtotal" className="text-base">{money(subtotal)}</span></div>
                  <p className="text-xs text-[#8C8C8C]">Shipping & taxes calculated at checkout.</p>
                  <button data-testid="cart-checkout-button" onClick={checkout} className="w-full bg-[#F2EFE9] text-[#0D0D0D] border border-[#F2EFE9] py-4 text-xs font-semibold tracking-[0.3em] transition-colors duration-300 hover:bg-transparent hover:text-[#F2EFE9]">CHECKOUT</button>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
