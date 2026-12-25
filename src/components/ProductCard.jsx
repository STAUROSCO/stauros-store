import { useState } from "react";
import { toast } from "sonner";
import { Plus } from "lucide-react";
import { TeePlaceholder } from "@/components/TeePlaceholder";
import { useCart } from "@/context/CartContext";
import { SIZES, money } from "@/data/products";

export const SizePills = ({ value, onChange, prefix, large = false }) => (
  <div className="flex gap-1.5">
    {SIZES.map((s) => (
      <button
        key={s}
        data-testid={`${prefix}-size-${s}`}
        onClick={() => onChange(s)}
        className={`${large ? "h-12 w-14 text-sm" : "h-9 w-10 text-xs"} border font-medium transition-colors duration-300 ${value === s ? "bg-[#F2EFE9] text-[#0D0D0D] border-[#F2EFE9]" : "border-[#262626] text-[#F2EFE9] hover:border-[#8C8C8C]"}`}
      >
        {s}
      </button>
    ))}
  </div>
);

export const ProductCard = ({ product, onOpen }) => {
  const [side, setSide] = useState("front");
  const [size, setSize] = useState(null);
  const { add, setOpen } = useCart();
  const quickAdd = () => {
    if (!size) return toast("Select a size first", { description: product.title });
    add(product.id, size);
    toast.success(`${product.title} — ${size}`, { description: "Added to cart", action: { label: "View cart", onClick: () => setOpen(true) } });
  };
  return (
    <article data-testid={`product-card-${product.id}`} className="group border border-[#262626] bg-[#0D0D0D] transition-colors duration-500 hover:border-[#383838]">
      <button
        data-testid={`product-image-${product.id}`}
        onClick={() => onOpen(product.id)}
        onMouseEnter={() => setSide("back")}
        onMouseLeave={() => setSide("front")}
        className="relative block w-full aspect-[4/5] overflow-hidden"
        aria-label={`View ${product.title}`}
      >
        <TeePlaceholder product={product} side={side} className="w-full h-full transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03]" />
        <span className="absolute right-3 top-3 font-display text-4xl text-[#0D0D0D]/20">{product.no}</span>
      </button>
      <div className="flex border-y border-[#262626]">
        {["front", "back"].map((s) => (
          <button key={s} data-testid={`product-${product.id}-toggle-${s}`} onClick={() => setSide(s)} className={`flex-1 py-2 font-mono-s text-[11px] tracking-[0.3em] uppercase transition-colors duration-300 ${side === s ? "bg-[#161616] text-[#F2EFE9]" : "text-[#8C8C8C] hover:text-[#F2EFE9]"}`}>
            {s}
          </button>
        ))}
      </div>
      <div className="p-5 sm:p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono-s text-xs tracking-[0.25em] text-[#8C8C8C]">DROP 01 — {product.no}</p>
            <h3 className="font-serif-sharp font-semibold text-lg sm:text-xl tracking-wide mt-2">{product.title}</h3>
            <p className="font-mono-s italic text-xs sm:text-sm text-[#F2EFE9]/75 mt-2">"{product.verse}" — {product.citation}</p>
          </div>
          <p data-testid={`product-price-${product.id}`} className="text-base font-medium whitespace-nowrap">{money(product.price)}</p>
        </div>
        <SizePills value={size} onChange={setSize} prefix={`card-${product.id}`} />
        <div className="grid grid-cols-2 gap-2">
          <button data-testid={`product-view-details-${product.id}`} onClick={() => onOpen(product.id)} className="border border-[#262626] py-3 text-xs tracking-[0.2em] transition-colors duration-300 hover:border-[#F2EFE9]">
            VIEW DETAILS
          </button>
          <button data-testid={`product-add-to-cart-${product.id}`} onClick={quickAdd} className="flex items-center justify-center gap-2 bg-[#F2EFE9] text-[#0D0D0D] border border-[#F2EFE9] py-3 text-xs font-semibold tracking-[0.2em] transition-colors duration-300 hover:bg-transparent hover:text-[#F2EFE9]">
            <Plus className="w-3.5 h-3.5" /> ADD TO CART
          </button>
        </div>
      </div>
    </article>
  );
};
