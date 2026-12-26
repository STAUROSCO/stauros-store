import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { CrossMark } from "@/components/CrossMark";
import { scrollToId, EASE } from "@/lib/scroll";

const NAV = [
  { label: "Shop", id: "shop" },
  { label: "The Mission", id: "mission" },
];

export const AnnouncementBar = () => (
  <div data-testid="announcement-bar" className="border-b border-[#262626] bg-[#111] py-2.5 text-center font-mono-s text-[11px] sm:text-xs tracking-[0.3em] text-[#F2EFE9]">
    HEAVYWEIGHT ENZYME-WASHED TEES <span className="text-[#8C8C8C] mx-2">•</span> DROP 01
  </div>
);

const ShopButton = () => (
  <button data-testid="header-shop-button" onClick={() => scrollToId("shop")} className="border border-[#262626] px-4 py-2 text-xs tracking-[0.2em] transition-colors duration-300 hover:border-[#F2EFE9]">
    SHOP DROP 01
  </button>
);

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
          <div className="hidden sm:block"><ShopButton /></div>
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
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { CrossMark } from "@/components/CrossMark";
import { scrollToId, EASE } from "@/lib/scroll";

const NAV = [
  { label: "Shop", id: "shop" },
  { label: "The Mission", id: "mission" },
];

export const AnnouncementBar = () => (
  <div data-testid="announcement-bar" className="border-b border-[#262626] bg-[#111] py-2.5 text-center font-mono-s text-[11px] sm:text-xs tracking-[0.3em] text-[#F2EFE9]">
    HEAVYWEIGHT ENZYME-WASHED TEES <span className="text-[#8C8C8C] mx-2">•</span> DROP 01
  </div>
);

const ShopButton = () => (
  <button data-testid="header-shop-button" onClick={() => scrollToId("shop")} className="border border-[#262626] px-4 py-2 text-xs tracking-[0.2em] transition-colors duration-300 hover:border-[#F2EFE9]">
    SHOP DROP 01
  </button>
);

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
          <div className="hidden sm:block"><ShopButton /></div>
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
