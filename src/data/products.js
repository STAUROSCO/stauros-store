export const SIZES = ["S", "M", "L", "XL"];

export const SPECS = [
  "100% Heavyweight Enzyme-Washed Cotton",
  "Boxy Drop-Shoulder Fit",
  "Vintage Off-White Print",
];

const CDN = "https://customer-assets-gfyr7b9c.emergentagent.net/job_worn-in-truth--2ho6s627/artifacts";

export const FRONT_IMG = { src: `${CDN}/9244d6e0d872225e_Screenshot%202026-12-13%20145835.png`, clip: "inset(0 8% 1% 1%)" };

export const PRODUCTS = [
  {
    id: "crucifixion",
    no: "01",
    title: "THE CRUCIFIXION TEE",
    verse: "IT IS FINISHED",
    citation: "John 19:30",
    price: 34,
    plate: "Plate I — Golgotha",
    back: { src: `${CDN}/925b95dad0d9413d_Screenshot%202026-12-12%20190251.png`, clip: "none" },
  },
  {
    id: "samson",
    no: "02",
    title: "THE SAMSON TEE",
    verse: "O LORD GOD, REMEMBER ME",
    citation: "Judges 16:28",
    price: 34,
    plate: "Plate II — The Pillars",
    back: { src: `${CDN}/81901652f59720ec_Screenshot%202026-12-12%20190301.png`, clip: "none" },
  },
  {
    id: "walking-on-water",
    no: "03",
    title: "WALKING ON WATER TEE",
    verse: "IT IS I; BE NOT AFRAID",
    citation: "Matthew 14:27",
    price: 34,
    plate: "Plate III — The Sea",
    back: { src: `${CDN}/785937daf340c312_Screenshot%202026-12-13%20145842.png`, clip: "inset(0 6% 0 0)" },
  },
];

export const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const money = (n) => `$${n.toFixed(2)}`;
