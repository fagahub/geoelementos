export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  imageSrc?: string;
  category:
    | "libreta"
    | "goma"
    | "alcancia"
    | "cosmetiquero"
    | "peluche"
    | "tijera"
    | "llavero";
};

export const products: Product[] = [
  {
    id: "libretas-kawaii",
    name: "Libretas kawaii ⭐🌸✨💖",
    description: "Portadas pastel y hojas listas para tus ideas más tiernas.",
    price: 5990,
    emoji: "📒",
    category: "libreta",
  },
  {
    id: "gomas-de-borrar",
    name: "Gomas de borrar ⭐🌸✨💖",
    description: "Suaves y adorables, borran sin romper el papel.",
    price: 2490,
    emoji: "🧼",
    category: "goma",
  },
  {
    id: "alcancias",
    name: "Alcancías ⭐🌸✨💖",
    description: "Guarda tus moneditas con estilo kawaii y mucha suerte.",
    price: 9990,
    emoji: "🐷",
    category: "alcancia",
  },
  {
    id: "cosmetiqueros",
    name: "Cosmetiqueros ⭐🌸✨💖",
    description: "Perfectos para lápices, maquillaje o mini tesoros.",
    price: 9990,
    emoji: "💄",
    category: "cosmetiquero",
  },
  {
    id: "peluches",
    name: "Peluches ⭐🌸✨💖",
    description: "Suavecitos, abrazables y listos para acompañarte.",
    price: 12990,
    emoji: "🧸",
    category: "peluche",
  },
  {
    id: "tijeras-kawaii",
    name: "Tijeras kawaii ⭐🌸✨💖",
    description: "Cortan preciso y se ven bonitas en tu estuche.",
    price: 2490,
    emoji: "✂️",
    category: "tijera",
  },
  {
    id: "llaveros",
    name: "Llaveros ⭐🌸✨💖",
    description: "Para tu mochila, llaves o estuche: un toque de ternura.",
    price: 4990,
    emoji: "🔑",
    category: "llavero",
  },
];
