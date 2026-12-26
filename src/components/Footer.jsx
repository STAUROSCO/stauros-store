import { CrossMark } from "@/components/CrossMark";
import { scrollToId } from "@/lib/scroll";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/stauros_co/" },
  { label: "TikTok", href: "https://www.tiktok.com/@stauros.co" },
  { label: "YouTube", href: "https://www.youtube.com/@staurosco" },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61597826050447" },
];

const Label = ({ children }) => <p className="font-mono-s text-xs tracking-[0.3em] text-[#8C8C8C] mb-4">{children}</p>;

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
          {["shop", "mission"].map((id) => (
            <button key={id} data-testid={`footer-nav-${id}`} onClick={() => scrollToId(id)} className="link-underline pb-1 uppercase tracking-[0.25em] text-[#F2EFE9]/85">{id}</button>
          ))}
        </div>
      </div>
      <div className="mt-16 grid sm:grid-cols-2 gap-10 border-t border-[#262626] pt-10">
        <div>
          <Label>SUPPORT</Label>
          <a data-testid="footer-support-email" href="mailto:Staurosco770@gmail.com" className="link-underline pb-1 text-sm sm:text-base text-[#F2EFE9]">Staurosco770@gmail.com</a>
        </div>
        <div className="sm:text-right">
          <Label>FOLLOW</Label>
          <div className="flex flex-wrap sm:justify-end gap-x-8 gap-y-3">
            {SOCIALS.map((s) => (
              <a key={s.label} data-testid={`footer-social-${s.label.toLowerCase()}`} href={s.href} target="_blank" rel="noopener noreferrer" className="link-underline pb-1 text-xs uppercase tracking-[0.25em] text-[#F2EFE9]/85 hover:text-[#F2EFE9]">{s.label}</a>
            ))}
          </div>
        </div>
      </div>
      <p aria-hidden="true" className="font-display font-black text-outline text-[17vw] leading-none tracking-tight mt-16 select-none text-center">STAUROS</p>
      <div className="mt-8 flex flex-col sm:flex-row justify-between gap-3 font-mono-s text-xs text-[#8C8C8C]">
        <span>© 2026 STAUROS CO. All rights reserved.</span>
        <span data-testid="footer-tagline">DROP 01 — ETCHED IN FAITH</span>
      </div>
    </div>
  </footer>
);
