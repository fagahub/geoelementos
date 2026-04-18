export const categorySlugs = [
  "libretas",
  "gomas-de-borrar",
  "alcancias",
  "cosmetiqueros",
  "peluches",
  "tijeras",
  "llaveros",
  "maquillaje",
] as const;

export type CategorySlug = (typeof categorySlugs)[number];

export type Category = {
  slug: CategorySlug;
  name: string;
  emoji: string;
  description: string;
};

export type Product = {
  id: string;
  category: CategorySlug;
  name: string;
  description: string;
  price: number;
  emoji: string;
  imageSrc?: string;
};

export const categories: Category[] = [
  {
    slug: "libretas",
    name: "Libretas",
    emoji: "📒",
    description: "Portadas tiernas para estudiar con estilo.",
  },
  {
    slug: "gomas-de-borrar",
    name: "Gomas de borrar",
    emoji: "🧼",
    description: "Suaves y adorables, perfectas para tu estuche.",
  },
  {
    slug: "alcancias",
    name: "Alcancías",
    emoji: "🐷",
    description: "Ahorra con mucho color y ternura kawaii.",
  },
  {
    slug: "cosmetiqueros",
    name: "Cosmetiqueros",
    emoji: "💄",
    description: "Organiza tus cosas con diseños pastel.",
  },
  {
    slug: "peluches",
    name: "Peluches",
    emoji: "🧸",
    description: "Compañeros suaves para decorar y abrazar.",
  },
  {
    slug: "tijeras",
    name: "Tijeras",
    emoji: "✂️",
    description: "Corte preciso con un toque cute.",
  },
  {
    slug: "llaveros",
    name: "Llaveros",
    emoji: "🔑",
    description: "Detalles kawaii para mochilas y llaves.",
  },
  {
    slug: "maquillaje",
    name: "Maquillaje",
    emoji: "💖",
    description: "Brillos y tonos lindos para tu rutina.",
  },
];

export const products: Product[] = [
  {
    id: "libreta-kitty-pastel",
    category: "libretas",
    name: "Libreta Kitty pastel ⭐🌸✨💖",
    description: "80 hojas lisas, tapa dura y detalles holográficos.",
    price: 6990,
    emoji: "📓",
  },
  {
    id: "libreta-nube-dream",
    category: "libretas",
    name: "Libreta Nube Dream ⭐🌸✨💖",
    description: "Formato A5, hojas punteadas para lettering.",
    price: 6490,
    emoji: "☁️",
  },
  {
    id: "libreta-rabbit-study",
    category: "libretas",
    name: "Libreta Rabbit Study ⭐🌸✨💖",
    description: "Separadores internos y bolsillo para stickers.",
    price: 7590,
    emoji: "🐰",
  },
  {
    id: "goma-osito-mint",
    category: "gomas-de-borrar",
    name: "Goma Osito Mint ⭐🌸✨💖",
    description: "Borrado suave, ideal para lápiz grafito.",
    price: 1790,
    emoji: "🧸",
  },
  {
    id: "goma-macarons-pack",
    category: "gomas-de-borrar",
    name: "Pack Gomas Macaron ⭐🌸✨💖",
    description: "Set de 4 unidades en colores pastel.",
    price: 3490,
    emoji: "🍬",
  },
  {
    id: "goma-corazon-lavanda",
    category: "gomas-de-borrar",
    name: "Goma Corazón Lavanda ⭐🌸✨💖",
    description: "Diseño compacto, no quiebra el papel.",
    price: 1990,
    emoji: "💜",
  },
  {
    id: "alcancia-chanchito-gold",
    category: "alcancias",
    name: "Alcancía Chanchito Gold ⭐🌸✨💖",
    description: "Cerámica esmaltada con acabado brillante.",
    price: 11990,
    emoji: "🐷",
  },
  {
    id: "alcancia-gatito-lucky",
    category: "alcancias",
    name: "Alcancía Gatito Lucky ⭐🌸✨💖",
    description: "Apertura inferior para retirar monedas.",
    price: 10990,
    emoji: "🐱",
  },
  {
    id: "alcancia-unicornio-sweet",
    category: "alcancias",
    name: "Alcancía Unicornio Sweet ⭐🌸✨💖",
    description: "Modelo grande para metas de ahorro.",
    price: 12990,
    emoji: "🦄",
  },
  {
    id: "cosmetiquero-jelly",
    category: "cosmetiqueros",
    name: "Cosmetiquero Jelly Transparente ⭐🌸✨💖",
    description: "Resistente al agua, cierre rosado metálico.",
    price: 8990,
    emoji: "🫧",
  },
  {
    id: "cosmetiquero-flower-case",
    category: "cosmetiqueros",
    name: "Cosmetiquero Flower Case ⭐🌸✨💖",
    description: "Interior amplio con bolsillo extra.",
    price: 9990,
    emoji: "🌺",
  },
  {
    id: "cosmetiquero-heart-bag",
    category: "cosmetiqueros",
    name: "Cosmetiquero Heart Bag ⭐🌸✨💖",
    description: "Forma de corazón, ideal para viaje.",
    price: 10490,
    emoji: "💗",
  },
  {
    id: "peluche-panda-mini",
    category: "peluches",
    name: "Peluche Panda Mini ⭐🌸✨💖",
    description: "Ultra suave, tamaño perfecto para escritorio.",
    price: 8990,
    emoji: "🐼",
  },
  {
    id: "peluche-conejo-sleepy",
    category: "peluches",
    name: "Peluche Conejo Sleepy ⭐🌸✨💖",
    description: "Tela premium hipoalergénica.",
    price: 12990,
    emoji: "🐇",
  },
  {
    id: "peluche-axolotl-pink",
    category: "peluches",
    name: "Peluche Axolotl Pink ⭐🌸✨💖",
    description: "Edición kawaii con color pastel intenso.",
    price: 13990,
    emoji: "🩷",
  },
  {
    id: "tijera-sakura",
    category: "tijeras",
    name: "Tijera Sakura ⭐🌸✨💖",
    description: "Punta roma, corte preciso para manualidades.",
    price: 2990,
    emoji: "✂️",
  },
  {
    id: "tijera-cat-ears",
    category: "tijeras",
    name: "Tijera Cat Ears ⭐🌸✨💖",
    description: "Mango ergonómico y diseño de gatito.",
    price: 3290,
    emoji: "🐱",
  },
  {
    id: "tijera-rainbow-cut",
    category: "tijeras",
    name: "Tijera Rainbow Cut ⭐🌸✨💖",
    description: "Hoja recubierta para mayor durabilidad.",
    price: 3790,
    emoji: "🌈",
  },
  {
    id: "llavero-bunny-pop",
    category: "llaveros",
    name: "Llavero Bunny Pop ⭐🌸✨💖",
    description: "Acrílico brillante con colgante extra.",
    price: 3990,
    emoji: "🐰",
  },
  {
    id: "llavero-star-cloud",
    category: "llaveros",
    name: "Llavero Star Cloud ⭐🌸✨💖",
    description: "Argolla resistente para mochila o cartera.",
    price: 4290,
    emoji: "⭐",
  },
  {
    id: "llavero-kitty-bell",
    category: "llaveros",
    name: "Llavero Kitty Bell ⭐🌸✨💖",
    description: "Incluye mini campanita decorativa.",
    price: 4490,
    emoji: "🔔",
  },
  {
    id: "lip-gloss-candy",
    category: "maquillaje",
    name: "Lip Gloss Candy ⭐🌸✨💖",
    description: "Brillo hidratante tono rosa durazno.",
    price: 5990,
    emoji: "💋",
  },
  {
    id: "rubor-heart-compact",
    category: "maquillaje",
    name: "Rubor Heart Compact ⭐🌸✨💖",
    description: "Acabado natural con envase kawaii.",
    price: 8990,
    emoji: "💗",
  },
  {
    id: "set-brochas-pastel",
    category: "maquillaje",
    name: "Set Brochas Pastel ⭐🌸✨💖",
    description: "5 brochas suaves para uso diario.",
    price: 11990,
    emoji: "🖌️",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((product) => product.category === slug);
}

