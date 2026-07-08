import type { Product } from "@/lib/products";

const DATA_FILE = "data/admin-products.json";

async function readJsonFile(): Promise<Product[]> {
  const { readFile } = await import("node:fs/promises");
  try {
    const raw = await readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Product[]) : [];
  } catch {
    return [];
  }
}

async function writeJsonFile(products: Product[]): Promise<void> {
  const { writeFile, mkdir } = await import("node:fs/promises");
  const { dirname } = await import("node:path");
  await mkdir(dirname(DATA_FILE), { recursive: true });
  await writeFile(DATA_FILE, JSON.stringify(products, null, 2) + "\n", "utf8");
}

export async function getPersistedAdminProducts(): Promise<Product[]> {
  return readJsonFile();
}

export async function addPersistedAdminProduct(product: Product): Promise<void> {
  const current = await readJsonFile();

  // Upsert by slug (admin may re-create same slug)
  const next = [product, ...current.filter((p) => p.slug !== product.slug)];
  await writeJsonFile(next);
}

export async function resetPersistedAdminProducts(): Promise<void> {
  await writeJsonFile([]);
}
