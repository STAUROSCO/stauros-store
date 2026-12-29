import Marquee from "react-fast-marquee";
import { CrossMark } from "@/components/CrossMark";

const WORDS = ["It is finished", "Remember me", "Be not afraid", "Etched in faith", "Made to testify", "Stauros Co."];

export const EditorialMarquee = () => (
  <section data-testid="editorial-marquee" className="border-b border-[#262626] bg-[#111] py-6 sm:py-8 overflow-hidden">
    <Marquee speed={28} gradient gradientColor="#111111" gradientWidth={80} autoFill>
      {WORDS.map((w, i) => (
        <span key={w} className="flex items-center">
          <span className={`font-display uppercase text-3xl sm:text-5xl tracking-tight px-8 ${i % 2 ? "text-outline" : "text-[#F2EFE9]"}`}>{w}</span>
          <CrossMark className="w-6 h-6 text-[#8C8C8C]" />
        </span>
      ))}
    </Marquee>
  </section>
);
