import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import { SizePills, BuyNow } from "@/components/ProductCard";
import { findProduct, money, SPECS, FIT_NOTE, FRONT_IMG } from "@/data/products";
import { EASE } from "@/lib/scroll";
const Body = ({ product }) => {
const images = product.gallery?.length
? product.gallery
: [
{ label: "Back", src: product.back.src },
{ label: "Front", src: FRONT_IMG.src },
];
const [idx, setIdx] = useState(0);
const [size, setSize] = useState(null);
const current = images[idx] || images;
const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
const next = () => setIdx((i) => (i + 1) % images.length);
return (
);
};
export const ProductModal = ({ productId, onClose }) => {
const product = productId ? findProduct(productId) : null;
useEffect(() => {
if (!product) return undefined;
const onKey = (e) => { if (e.key === "Escape") onClose(); };
window.addEventListener("keydown", onKey);
return () => window.removeEventListener("keydown", onKey);
}, [product, onClose]);
return (
);
};
