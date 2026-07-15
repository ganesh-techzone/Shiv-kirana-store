import { categories } from "./categories";
import type { Product } from "../types";

// Products intentionally mirror categories (name-only display, no prices),
// as requested — each category doubles as a browsable "product" card.
export const products: Product[] = categories.map((c) => ({
  id: c.id,
  name: c.name,
  categoryId: c.id,
  image: c.image,
  featured: c.id === "chicken-masala" || c.id === "mutton-masala",
}));

export const featuredProducts = products.filter((p) => p.featured);
