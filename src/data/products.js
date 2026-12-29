export const SIZES = ["S", "M", "L", "XL", "2XL"];

export const FIT_NOTE = "Heavyweight enzyme-washed cotton with a boxy, oversized streetwear fit and drop shoulders. Take your normal size for an oversized look, or size down one size for a closer fit. Wash cold inside-out and hang dry to preserve the print and prevent shrinkage.";

export const SPECS = [
  "100% Heavyweight Enzyme-Washed Cotton",
  "Boxy Drop-Shoulder Fit",
  "Vintage Off-White Print",
];

const CDN = "https://customer-assets-gfyr7b9c.emergentagent.net/job_worn-in-truth--2ho6s627/artifacts";

export const FRONT_IMG = { src: `${CDN}/9244d6e0d872225e_Screenshot%202026-12-13%20145835.png`, clip: "inset(0 8% 1% 1%)" };

const look = (n) => ({ src: encodeURI(`/images/lookbook/Mockup-R00108-C001-V7-261229${n === "" ? "" : ` (${n})`}.jpeg`), clip: "none", model: true });

const BACK_01 = { src: `${CDN}/925b95dad0d9413d_Screenshot%202026-12-12%20190251.png`, clip: "none" };
const BACK_02 = { src: `${CDN}/81901652f59720ec_Screenshot%202026-12-12%20190301.png`, clip: "none" };
const BACK_03 = { src: `${CDN}/785937daf340c312_Screenshot%202026-12-13%20145842.png`, clip: "inset(0 6% 0 0)" };

export const PRODUCTS = [
  {
    id: "crucifixion",
    no: "01",
    title: "THE IT IS FINISHED TEE",
    link: "https://buy.stripe.com/dRm28q32Og3y2gdbJHbfO00",
    verse: "IT IS FINISHED",
    citation: "John 19:30",
    price: 28,
    plate: "Plate I — Golgotha",
    back: BACK_01,
    gallery: [BACK_01, look(2), look(1), look(3), look("")],
  },
  {
    id: "samson",
    no: "02",
    title: "THE O LORD GOD, REMEMBER ME TEE",
    link: "https://buy.stripe.com/4gM6oGgTEbNig73eVTbfO01",
    verse: "O LORD GOD, REMEMBER ME",
    citation: "Judges 16:28",
    price: 28,
    plate: "Plate II — The Pillars",
    back: BACK_02,
    gallery: [BACK_02, look(6), look(4), look(5), look(7)],
  },
  {
    id: "walking-on-water",
    no: "03",
    title: "THE IT IS I; BE NOT AFRAID TEE",
    link: "https://buy.stripe.com/14A3cu8n88B63khaFDbfO02",
    verse: "IT IS I; BE NOT AFRAID",
    citation: "Matthew 14:27",
    price: 28,
    plate: "Plate III — The Sea",
    back: BACK_03,
    gallery: [BACK_03, look(8), look(9), look(10), look(11)],
  },
];

export const findProduct = (id) => PRODUCTS.find((p) => p.id === id);
export const money = (n) => `$${n.toFixed(2)}`;
