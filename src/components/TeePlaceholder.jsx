import { motion } from "framer-motion";
import { FRONT_IMG } from "@/data/products";

export const TeePhoto = ({ img, alt, className = "" }) => (
  <img src={img.src} alt={alt} loading="lazy" style={{ clipPath: img.clip }} className={`w-full h-full object-contain mix-blend-multiply ${className}`} />
);

export const TeePlaceholder = ({ product, side = "front", className = "", label = true }) => (
  <div className={`relative overflow-hidden bg-[#EDE9E1] ${className}`}>
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_45%,#F7F4EE,transparent_70%)]" />
    {["front", "back"].map((s) => (
      <motion.div
        key={s}
        className="absolute inset-[6%]"
        initial={false}
        animate={{ opacity: side === s ? 1 : 0, scale: side === s ? 1 : 0.97 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <TeePhoto img={s === "front" ? FRONT_IMG : product.back} alt={`${product.title} — ${s}`} />
      </motion.div>
    ))}
    {label && (
      <span className="absolute left-3 top-3 font-mono-s text-[11px] sm:text-xs tracking-[0.25em] text-[#0D0D0D]/70">
        {side === "front" ? "FRONT" : "BACK"}
      </span>
    )}
  </div>
);
