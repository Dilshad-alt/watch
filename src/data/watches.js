// Each color is one swatch on the product page; the first is the default.
// To add a color, put its photos in public/images/watches/<slug>/<color>/ and add
// e.g. { name: "Blue Dial / Silver Case", images: ["blue/1", "blue/2"] }
export const watches = [
  {
    id: 1,
    slug: "citizen-l-arcly",
    name: "Citizen L Arcly",
    category: "Elegant",
    demoUsdPrice: 249,
    pricePkr: 2499,
    colors: [{ name: "Pink Pearl Dial / Rose Gold Case", images: [1, 2, 3] }],
    description: "Elegant styling with a refined and timeless appearance.",
  },
  {
    id: 2,
    slug: "mechanical-men",
    name: "Mechanical Men",
    category: "Mechanical",
    demoUsdPrice: 299,
    pricePkr: 2999,
    colors: [{ name: "Salmon Dial / Silver Case", images: [1, 2, 3] }],
    description: "A sophisticated timepiece inspired by mechanical craftsmanship.",
  },
  {
    id: 3,
    slug: "promaster-nighthawk",
    name: "Promaster Nighthawk",
    category: "Sport",
    demoUsdPrice: 349,
    pricePkr: 3499,
    colors: [{ name: "Black Dial / Green Strap", images: [1, 2, 3] }],
    description: "Bold design with a distinctive aviation-inspired appearance.",
  },
  {
    id: 4,
    slug: "quartz-standard",
    name: "Quartz Standard",
    category: "Classic",
    demoUsdPrice: 199,
    pricePkr: 1999,
    colors: [{ name: "White Dial / Two-Tone Case", images: [1] }],
    description: "Minimal styling designed for everyday elegance.",
    fitGuide: {
      label: "Watch fit guide",
      text: "How to measure your wrist for a watch",
      href: "/blog/how-to-measure-wrist-for-watch",
    },
  },
  {
    id: 5,
    slug: "zenshin-60",
    name: "Zenshin 60",
    category: "Premium",
    demoUsdPrice: 399,
    pricePkr: 3999,
    colors: [{ name: "Beige Dial / Silver Case", images: [1, 2, 3, 4] }],
    description: "Contemporary design with a refined metallic finish.",
  },
].map((watch) => {
  const colors = watch.colors.map((color) => ({
    ...color,
    images: color.images.map(
      (image) => `/images/watches/${watch.slug}/${image}.webp`
    ),
  }));

  return { ...watch, colors, images: colors[0].images };
});