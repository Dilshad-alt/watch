export const watches = [
  {
    id: 1,
    slug: "citizen-l-arcly",
    name: "Citizen L Arcly",
    category: "Elegant",
    price: 249,
    images: [1, 2, 3],
    description: "Elegant styling with a refined and timeless appearance.",
  },
  {
    id: 2,
    slug: "mechanical-men",
    name: "Mechanical Men",
    category: "Mechanical",
    price: 299,
    images: [1, 2, 3],
    description: "A sophisticated timepiece inspired by mechanical craftsmanship.",
  },
  {
    id: 3,
    slug: "promaster-nighthawk",
    name: "Promaster Nighthawk",
    category: "Sport",
    price: 349,
    images: [1, 2, 3],
    description: "Bold design with a distinctive aviation-inspired appearance.",
  },
  {
    id: 4,
    slug: "quartz-standard",
    name: "Quartz Standard",
    category: "Classic",
    price: 199,
    images: [1],
    description: "Minimal styling designed for everyday elegance.",
  },
  {
    id: 5,
    slug: "zenshin-60",
    name: "Zenshin 60",
    category: "Premium",
    price: 399,
    images: [1, 2, 3, 4],
    description: "Contemporary design with a refined metallic finish.",
  },
].map((watch) => ({
  ...watch,
  images: watch.images.map(
    (number) => `/images/watches/${watch.slug}/${number}.webp`
  ),
}));