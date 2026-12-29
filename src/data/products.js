export const SIZES = ["S", "M", "L", "XL", "2XL"];

export const FIT_NOTE =
  "Heavyweight enzyme-washed cotton with a boxy, oversized streetwear fit and drop shoulders. Take your normal size for an oversized look, or size down one size for a closer fit. Wash cold inside-out and hang dry to preserve the print and prevent shrinkage.";

export const SPECS = [
  "100% Heavyweight Enzyme-Washed Cotton",
  "Boxy Drop-Shoulder Fit",
  "Vintage Off-White Print",
];

const CDN =
  "https://emergentagent.net";

export const FRONT_IMG = {
  src: `${CDN}/9244d6e0d872225e_Screenshot%202026-12-13%20145835.png`,
  clip: "inset(0 8% 1% 1%)",
};

export const PRODUCTS = [
  {
    id: "crucifixion",
    no: "01",
    title: "THE IT IS FINISHED TEE",
    link: "https://stripe.com",
    verse: "IT IS FINISHED",
    citation: "John 19:30",
    price: 28,
    plate: "Plate I — Golgotha",
    back: {
      src: "/images/lookbook/Mockup-R00108-C001-V7-261229 (2).jpeg",
      clip: "none",
    },
    gallery: [
      {
        label: "Back",
        src: "/images/lookbook/Mockup-R00108-C001-V7-261229 (2).jpeg",
      },
      {
        label: "Back Alt",
        src: "/images/lookbook/Mockup-R00108-C001-V7-261229 (1).jpeg",
      },
      {
        label: "Front",
        src: "/images/lookbook/Mockup-R00108-C001-V7-261229 (3).jpeg",
      },
      {
        label: "Front Alt",
        src: "/images/lookbook/Mockup-R00108-C001-V7-261229.jpeg",
      },
      {
        label: "Flat",
        src: `${CDN}/925b95dad0d9413d_Screenshot%202026-12-12%20190251.png`,
      },
    ],
  },
  {
    id: "samson",
    no: "02",
    title: "THE O LORD GOD, REMEMBER ME TEE",
    link: "https://stripe.com",
    verse: "O LORD GOD, REMEMBER ME",
    citation: "Judges 16:28",
    price: 28,
    plate: "Plate II — The Pillars",
    back: {
      src: "/images/lookbook/Mockup-R00108-C001-V7-261229 (6).jpeg",
      clip: "none",
    },
    gallery: [
      {
        label: "Back",
        src: "/images/lookbook/Mockup-R00108-C001-V7-261229 (6).jpeg",
      },
      {
        label: "Front",
        src: "/images/lookbook/Mockup-R00108-C001-V7-261229 (4).jpeg",
      },
      {
        label: "Side",
        src: "/images/lookbook/Mockup-R00108-C001-V7-261229 (5).jpeg",
      },
      {
        label: "Front Alt",
        src: "/images/lookbook/Mockup-R00108-C001-V7-261229 (7).jpeg",
      },
      {
        label: "Flat",
        src: `${CDN}/81901652f59720ec_Screenshot%202026-12-12%20190301.png`,
      },
    ],
  },
  {
    id: "walking-on-water",
    no: "03",
    title: "THE IT IS I; BE NOT AFRAID TEE",
    link: "https://stripe.com",
    verse: "IT IS I; BE NOT AFRAID",
    citation: "Matthew 14:27",
    price: 28,
    plate: "Plate III — The Sea",
    back: {
      src: "/images/lookbook/Mockup-R00108-C001-V7-261229 (8).jpeg",
      clip: "none",
    },
    gallery: [
      {
        label: "Back",
        src: "/images/lookbook/Mockup-R00108-C001-V7-261229 (8).jpeg",
      },
      {
        label: "Back Alt",
        src: "/images/lookbook/Mockup-R00108-C001-V7-261229 (9).jpeg",
      },
      {
        label: "Front",
        src: "/images/lookbook/Mockup-R00108-C001-V7-261229 (10).jpeg",
      },
      {
        label: "Front Alt",
        src: "/images/lookbook/Mockup-R00108-C001-V7-261229 (11).jpeg",
      },
      {
        label: "Flat",
        src: `${CDN}/785937daf340c312_Screenshot%202026-12-13%20145842.png`,
      },
    ],
  },
];

export const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const money = (n) => `$${n.toFixed(2)}`;
