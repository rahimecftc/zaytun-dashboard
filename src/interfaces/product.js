export const createProduct = (name, category, price, stock, description) => ({
  id: Date.now().toString(),
  name: name.trim(),
  category,
  price: parseFloat(price),
  stock: parseInt(stock, 10),
  description: description.trim(),
  createdAt: new Date().toISOString(),
});

export const LOW_STOCK_THRESHOLD = 15;

export const CATEGORIES = [
  "Oil",
  "Care",
  "Aroma",
  "Tea",
  "Fragrance",
  "Body",
  "Hair",
  "Lip",
];

export const STORAGE_KEY = "zaytun_products";

export const DEFAULT_PRODUCTS = [
  {
    id: "1",
    name: "Extra Virgin Olive Oil",
    category: "Oil",
    price: 329,
    stock: 24,
    description:
      "Premium extra virgin olive oil, cold pressed from hand-picked Mediterranean olives.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Olive Soap",
    category: "Care",
    price: 129,
    stock: 18,
    description:
      "Natural handcrafted soap enriched with pure olive oil. Gentle for all skin types.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Olive Candle",
    category: "Aroma",
    price: 189,
    stock: 12,
    description:
      "Hand-poured soy wax candle with a warm Mediterranean olive fragrance.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "4",
    name: "Olive Leaf Tea",
    category: "Tea",
    price: 149,
    stock: 30,
    description:
      "Antioxidant-rich herbal tea crafted from sun-dried pure olive leaves.",
    createdAt: new Date().toISOString(),
  },
];
