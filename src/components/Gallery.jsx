import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TeePlaceholder } from "@/components/TeePlaceholder";

const Slide = ({ img, alt, active }) => (
  <motion.div className="absolute inset-0 bg-[#161616]" initial={false} animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 1.03 }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }} style={{ pointerEvents: active ? "auto" : "none" }}>
    <img src={img.src} alt={alt} loading="lazy" className="w-full h-full object-cover" />
  </motion.div>
);

const Arrow = ({ dir, onClick, testId }) => (
  <button
    data-testid={testId}
    onClick={(e) => { e.stopPropagation(); onClick(); }}
    aria-label={dir === "prev" ? "Previous photo" : "Next photo"}
    className={`absolute top-1/2 -translate-y-1/2 ${dir === "prev" ? "left-2" : "right-2"} z-10 flex h-9 w-9 items-center justify-center bg-[#0D0D0D]/80 border border-[#262626] text-[#F2EFE9] backdrop-blur transition-colors duration-300 hover:border-[#F2EFE9]`}
  >
    {dir === "prev" ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
  </button>
);

export const Gallery = ({ product, index, setIndex, side, prefix, className = "" }) => {
  const total = product.gallery.length;
  const step = (d) => setIndex((index + d + total) % total);
  const touch = useRef({ x: 0, y: 0, dx: 0, horizontal: false, swiped: false });
  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY, dx: 0, horizontal: false, swiped: false };
  };
  const onTouchMove = (e) => {
    const t = e.touches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    touch.current.dx = dx;
    if (!touch.current.horizontal && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) touch.current.horizontal = true;
    if (touch.current.horizontal) e.stopPropagation();
  };
  const onTouchEnd = (e) => {
    const { horizontal, dx } = touch.current;
    if (!horizontal) return;
    e.stopPropagation();
    touch.current.swiped = true;
    if (Math.abs(dx) >= 40) step(dx < 0 ? 1 : -1);
  };
  const onClickCapture = (e) => {
    if (!touch.current.swiped) return;
    touch.current.swiped = false;
    e.stopPropagation();
    e.preventDefault();
  };
  return (
    <div
      data-testid={`${prefix}-gallery`}
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
      onClickCapture={onClickCapture}
      style={{ touchAction: "pan-y" }}
      className={`relative overflow-hidden select-none ${className}`}
    >
      <motion.div className="absolute inset-0" initial={false} animate={{ opacity: index === 0 ? 1 : 0 }} transition={{ duration: 0.6 }}>
        <TeePlaceholder product={product} side={side} className="w-full h-full" />
      </motion.div>
      {product.gallery.slice(1).map((img, i) => (
        <Slide key={img.src} img={img} alt={`${product.title} — lookbook ${i + 1}`} active={index === i + 1} />
      ))}
      <Arrow dir="prev" onClick={() => step(-1)} testId={`${prefix}-gallery-prev`} />
      <Arrow dir="next" onClick={() => step(1)} testId={`${prefix}-gallery-next`} />
      <span data-testid={`${prefix}-gallery-counter`} className="absolute bottom-3 right-3 z-10 bg-[#0D0D0D]/80 border border-[#262626] px-2 py-1 font-mono-s text-[11px] tracking-[0.2em] text-[#F2EFE9]">
        {index + 1} / {total}
      </span>
    </div>
  );
};

export const Thumbs = ({ product, index, setIndex }) => (
  <div className="grid grid-cols-5 gap-1.5 p-1.5 bg-[#0D0D0D]">
    {product.gallery.map((img, i) => (
      <button key={img.src} data-testid={`modal-thumb-${i}`} onClick={() => setIndex(i)} aria-label={`Show photo ${i + 1}`} className={`relative aspect-square overflow-hidden border transition-colors duration-300 ${i === index ? "border-[#F2EFE9]" : "border-[#262626] opacity-60 hover:opacity-100"}`}>
        {img.model ? (
          <img src={img.src} alt="" loading="lazy" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-[#EDE9E1]"><img src={img.src} alt="" style={{ clipPath: img.clip }} className="w-full h-full object-contain mix-blend-multiply" /></div>
        )}
      </button>
    ))}
  </div>
);
