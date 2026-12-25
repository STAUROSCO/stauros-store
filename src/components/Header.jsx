import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, ShoppingBag, X } from "lucide-react";
import { CrossMark } from "@/components/CrossMark";
import { useCart } from "@/context/CartContext";
import { scrollToId, EASE } from "@/lib/scroll";

const NAV = [
  { label: "Shop", id: "shop" },
  { label: "The Mission", id: "mission" },
  { label: "Sizing", id: "sizing" },
];

export const AnnouncementBar = () => (
  <div data-testid="announcement-bar" className="border-b border-[#262626] bg-[#111] py-2.5 text-center font-mono-s text-[11px] sm:text-xs tracking-[0.3em] text-[#F2EFE9]">
    HEAVYWEIGHT ENZYME-WASHED TEES <span className="text-[#8C8C8C] mx-2">•</span> DROP 01
  </div>
);

const CartButton = () => {
  const { count, setOpen } = useCart();
  return (
    <button data-testid="header-cart-button" onClick={() => setOpen(true)} className="group relative flex items-center gap-2 border border-[#262626] px-3 py-2 transition-colors duration-300 hover:border-[#F2EFE9]" aria-label="Open cart">
      <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />
      <span className="hidden sm:inline text-xs tracking-[0.2em]">CART</span>
      <motion.span key={count} data-testid="header-cart-count" initial={{ scale: 1.6 }} animate={{ scale: 1 }} transition={{ duration: 0.4, ease: EASE }} className="min-w-[20px] h-5 px-1 bg-[#F2EFE9] text-[#0D0D0D] text-[11px] font-semibold flex items-center justify-center">
        {count}
      </motion.span>
    </button>
  );
};

export const Header = () => {
  const [menu, setMenu] = useState(false);
  const go = (id) => { setMenu(false); scrollToId(id); };
  return (
    <header data-testid="site-header" className="sticky top-0 z-40 border-b border-[#262626] bg-[#0D0D0D]/85 backdrop-blur-xl">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 h-16 flex items-center justify-between">
        <button data-testid="header-logo" onClick={() => scrollToId("top")} className="flex items-center gap-2.5 group">
          <CrossMark className="w-6 h-6 transition-transform duration-700 group-hover:rotate-180" />
          <span className="font-display font-bold text-base sm:text-lg tracking-[0.12em]">STAUROS CO.</span>
        </button>
        <nav className="hidden md:flex items-center gap-10">
          {NAV.map((n) => (
            <button key={n.id} data-testid={`nav-${n.id}`} onClick={() => go(n.id)} className="link-underline text-xs uppercase tracking-[0.25em] text-[#F2EFE9]/85 hover:text-[#F2EFE9] pb-1">
              {n.label}
            </button>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <CartButton />
          <button data-testid="mobile-menu-toggle" onClick={() => setMenu((m) => !m)} className="md:hidden border border-[#262626] p-2" aria-label="Menu">
            {menu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menu && (
          <motion.nav data-testid="mobile-menu" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.5, ease: EASE }} className="md:hidden overflow-hidden border-t border-[#262626] bg-[#0D0D0D]">
            {NAV.map((n, i) => (
              <button key={n.id} data-testid={`mobile-nav-${n.id}`} onClick={() => go(n.id)} className="flex w-full items-baseline justify-between px-5 py-5 border-b border-[#262626] font-display text-2xl">
                {n.label}<span className="font-mono-s text-xs text-[#8C8C8C]">0{i + 1}</span>
              </button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
