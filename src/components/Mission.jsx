import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal, Eyebrow } from "@/components/Reveal";
import { CrossMark } from "@/components/CrossMark";

const PILLARS = [
  { n: "I", t: "The Engraving", d: "Gustave Doré's biblical engravings, first published in 1866, rendered scripture in light and shadow. We carry those plates onto cloth." },
  { n: "II", t: "The Garment", d: "Heavyweight, enzyme-washed cotton cut boxy with a dropped shoulder. Made to be worn hard and kept for years." },
  { n: "III", t: "The Testimony", d: "One verse per piece. Worn on the back, so it speaks to whoever walks behind you." },
];

export const Mission = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-25, 25]);
  return (
    <section id="mission" ref={ref} data-testid="mission-section" className="relative overflow-hidden border-y border-[#262626] bg-[#111]">
      <motion.div style={{ rotate }} className="pointer-events-none absolute -right-32 top-10 text-[#F2EFE9]/[0.03]">
        <CrossMark className="w-[520px] h-[520px]" />
      </motion.div>
      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 py-24 lg:py-36 grid lg:grid-cols-12 gap-14">
        <Reveal className="lg:col-span-5">
          <Eyebrow>The Mission — Σταυρός</Eyebrow>
          <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl leading-tight mt-6">Not merch. A witness.</h2>
          <p className="mt-8 text-sm sm:text-base leading-relaxed text-[#F2EFE9]/80 max-w-md">
            Stauros is the Greek word for the cross. Everything we make points back to it, through old engravings, heavy cotton and plain scripture.
          </p>
        </Reveal>
        <div className="lg:col-span-6 lg:col-start-7 border-t border-[#262626]">
          {PILLARS.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.1}>
              <div data-testid={`mission-pillar-${i + 1}`} className="group grid grid-cols-[3.5rem_1fr] gap-4 py-8 border-b border-[#262626]">
                <span className="font-display text-2xl text-[#8C8C8C] transition-colors duration-500 group-hover:text-[#F2EFE9]">{p.n}</span>
                <div>
                  <h3 className="font-serif-sharp text-lg sm:text-xl font-semibold tracking-wide">{p.t}</h3>
                  <p className="mt-3 text-sm sm:text-base text-[#8C8C8C] leading-relaxed">{p.d}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
