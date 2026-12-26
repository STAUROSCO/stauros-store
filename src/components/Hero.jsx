import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { TeePhoto } from "@/components/TeePlaceholder";
import { PRODUCTS } from "@/data/products";
import { scrollToId, EASE } from "@/lib/scroll";

const Line = ({ children, delay, className = "" }) => (
  <span className="block overflow-hidden pb-[0.08em]">
    <motion.span className={`block ${className}`} initial={{ y: "110%" }} animate={{ y: "0%" }} transition={{ duration: 1.3, ease: EASE, delay }}>
      {children}
    </motion.span>
  </span>
);

const Fade = ({ children, delay, className = "" }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE, delay }}>
    {children}
  </motion.div>
);

const Corner = ({ pos }) => <span className={`absolute w-4 h-4 border-[#0D0D0D]/50 ${pos}`} />;

const Lookbook = () => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 18 });
  const { scrollY } = useScroll();
  const py = useTransform(scrollY, [0, 800], [0, -90]);
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };
  return (
    <motion.div style={{ y: py }} className="relative [perspective:1200px]" onMouseMove={onMove} onMouseLeave={reset}>
      <motion.div
        data-testid="hero-lookbook-frame"
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        initial={{ clipPath: "inset(100% 0 0 0)" }}
        animate={{ clipPath: "inset(0% 0 0 0)" }}
        transition={{ duration: 1.6, ease: EASE, delay: 0.5 }}
        className="relative aspect-[4/5] w-full bg-[#EDE9E1] border border-[#262626] overflow-hidden"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_42%,#F9F6F0,transparent_70%)]" />
        <div className="absolute inset-x-[4%] top-[6%] bottom-[16%]">
          <TeePhoto img={PRODUCTS[0].back} alt={`${PRODUCTS[0].title} — back print`} className="mix-blend-multiply" />
        </div>
        <Corner pos="left-4 top-4 border-l border-t" />
        <Corner pos="right-4 top-4 border-r border-t" />
        <Corner pos="left-4 bottom-4 border-l border-b" />
        <Corner pos="right-4 bottom-4 border-r border-b" />
        <div style={{ transform: "translateZ(40px)" }} className="absolute inset-x-6 bottom-8 flex items-end justify-between">
          <div>
            <p className="font-mono-s text-xs tracking-[0.3em] text-[#0D0D0D]/60">PLATE I. — JOHN 19:30</p>
            <p className="font-serif-sharp text-lg mt-1 text-[#0D0D0D]">{PRODUCTS[0].title}</p>
          </div>
          <p className="font-mono-s text-xs tracking-[0.25em] text-[#0D0D0D]/60">BACK</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const Hero = () => (
  <section id="top" data-testid="hero-section" className="relative overflow-hidden border-b border-[#262626]">
    <div className="absolute inset-0 hatch opacity-70" />
    <div className="absolute -left-40 top-10 w-[700px] h-[700px] rounded-full bg-[#F2EFE9]/[0.035] blur-[120px]" />
    <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 pt-14 sm:pt-20 lg:pt-24 pb-20 lg:pb-28 grid lg:grid-cols-12 gap-12 lg:gap-10 items-end">
      <div className="lg:col-span-7">
        <Fade delay={0.1}><p className="font-mono-s text-xs tracking-[0.35em] text-[#8C8C8C] mb-8">THE FIRST COLLECTION — DROP 01</p></Fade>
        <h1 data-testid="hero-headline" className="font-display font-black uppercase leading-[0.95] tracking-tight text-[13vw] sm:text-7xl lg:text-[6.2rem] xl:text-[7.4rem]">
          <Line delay={0.25}>Etched</Line>
          <Line delay={0.4} className="pl-[8vw] lg:pl-24">in</Line>
          <Line delay={0.55}>Faith.</Line>
        </h1>
        <Fade delay={1.1} className="mt-10 grid sm:grid-cols-[1fr_auto] gap-8 items-end max-w-2xl">
          <p data-testid="hero-subheadline" className="text-sm sm:text-base leading-relaxed text-[#F2EFE9]/80 max-w-md">
            Heavyweight streetwear featuring 19th-century Gustave Doré biblical engravings. Built to last. Made to testify.
          </p>
          <button data-testid="hero-shop-cta" onClick={() => scrollToId("shop")} className="group inline-flex items-center gap-3 bg-[#F2EFE9] text-[#0D0D0D] px-7 py-4 text-xs font-semibold tracking-[0.25em] border border-[#F2EFE9] transition-colors duration-300 hover:bg-transparent hover:text-[#F2EFE9]">
            SHOP DROP 01
            <ArrowDownRight className="w-4 h-4 transition-transform duration-500 group-hover:rotate-45" />
          </button>
        </Fade>
      </div>
      <div className="lg:col-span-5 lg:pl-6">
        <Lookbook />
      </div>
    </div>
  </section>
);
