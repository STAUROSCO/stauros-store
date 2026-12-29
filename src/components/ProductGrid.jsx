import { ProductCard } from "@/components/ProductCard";
import { Reveal, Eyebrow } from "@/components/Reveal";
import { PRODUCTS } from "@/data/products";

export const ProductGrid = ({ onOpen }) => (
  <section id="shop" data-testid="collection-section" className="mx-auto max-w-[1500px] px-5 sm:px-8 py-24 lg:py-36">
    <Reveal className="grid lg:grid-cols-12 gap-8 mb-14 lg:mb-20 items-end">
      <div className="lg:col-span-7">
        <Eyebrow>Three plates. One testimony.</Eyebrow>
        <h2 className="font-display font-bold uppercase text-3xl sm:text-4xl lg:text-5xl tracking-tight mt-5 leading-tight">
          Drop 01 — <span className="text-outline">Etched in Faith</span>
        </h2>
      </div>
      <p className="lg:col-span-4 lg:col-start-9 text-sm sm:text-base text-[#8C8C8C] leading-relaxed">
        Three heavyweight enzyme-washed black tees. Each carries a Doré engraving and a single line of scripture across the back, with the gothic cross on the left chest. Swipe or tap the arrows on any photo to see it in the lookbook.
      </p>
    </Reveal>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
      {PRODUCTS.map((p, i) => (
        <Reveal key={p.id} delay={i * 0.12} className={i === 1 ? "lg:mt-16" : ""}>
          <ProductCard product={p} onOpen={onOpen} />
        </Reveal>
      ))}
    </div>
  </section>
);
