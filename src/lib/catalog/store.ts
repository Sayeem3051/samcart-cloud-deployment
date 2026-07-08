import { products as seedProducts, type Product } from "@/lib/products";
import {
  addPersistedAdminProduct,
  getPersistedAdminProducts,
  resetPersistedAdminProducts,
} from "@/lib/catalog/persistent-store";

export type ProductInput = Omit<Product, "gallery"> & {
  gallery: string[];
};

/**
 * NOTE:
 * - For dev/demo we persist admin products to a local JSON file.
 * - For AWS (your choice: DynamoDB), replace persistent-store.ts with a DB-backed implementation.
 */
export async function getAllProducts(): Promise<Product[]> {
  const admin = await getPersistedAdminProducts();
  return [...admin, ...seedProducts];
}

export async function getAdminProducts(): Promise<Product[]> {
  return getPersistedAdminProducts();
}

export async function addAdminProduct(product: Product): Promise<void> {
  await addPersistedAdminProduct(product);
}

export async function resetAdminProducts(): Promise<void> {
  await resetPersistedAdminProducts();
}
