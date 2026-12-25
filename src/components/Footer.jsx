import { CrossMark } from "@/components/CrossMark";
import { scrollToId } from "@/lib/scroll";

export const Footer = () => (
  <footer data-testid="site-footer" className="border-t border-[#262626] overflow-hidden">
    <div className="mx-auto max-w-[1500px] px-5 sm:px-8 pt-20 pb-10">
      <div className="grid md:grid-cols-3 gap-10 items-start">
        <div className="flex items-center gap-3">
          <CrossMark className="w-8 h-8" />
          <span className="font-display font-bold text-xl tracking-[0.12em]">STAUROS CO.</span>
        </div>
        <blockquote className="md:text-center">
          <p className="font-display text-xl">"It is finished."</p>
          <cite className="not-italic font-mono-s text-xs tracking-[0.25em] text-[#8C8C8C]">JOHN 19:30</cite>
        </blockquote>
        <div className="flex md:justify-end gap-8 text-xs tracking-[0.25em] uppercase">
          {["shop", "mission", "sizing"].map((id) => (
            <button key={id} data-testid={`footer-nav-${id}`} onClick={() => scrollToId(id)} className="link-underline pb-1 uppercase tracking-[0.25em] text-[#F2EFE9]/85">{id}</button>
          ))}
        </div>
      </div>
      <p aria-hidden="true" className="font-display font-black text-outline text-[19vw] leading-none tracking-tight mt-16 select-none text-center">STAUROS</p>
      <div className="mt-8 flex flex-col sm:flex-row justify-between gap-3 font-mono-s text-xs text-[#8C8C8C]">
        <span>© 2026 STAUROS CO. All rights reserved.</span>
        <span>DROP 01 — WORN IN TRUTH</span>
      </div>
    </div>
  </footer>
);
