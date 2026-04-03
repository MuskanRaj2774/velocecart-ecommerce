import fs from 'fs/promises';
import path from 'path';
import { unstable_cache } from 'next/cache';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
}

export interface LayoutItem {
  id: string;
  type: string;
}

export interface StoreContent {
  heroTitle: string;
  heroSubtitle: string;
}

export interface StoreData {
  products: Product[];
  layout: LayoutItem[];
  content: StoreContent;
}

const dbPath = path.join(process.cwd(), 'src/data/store.json');

export const getStoreData = unstable_cache(
  async (): Promise<StoreData> => {
    const data = await fs.readFile(dbPath, 'utf8');
    return JSON.parse(data);
  },
  ['store-data'],
  { tags: ['products'] }
);

export const getProductById = unstable_cache(
  async (id: string): Promise<Product | null> => {
    const data = await getStoreData();
    return data.products.find((p) => p.id === id) || null;
  },
  ['product-by-id'],
  { tags: ['products'] }
);

export async function updateProductPriceDB(id: string, newPrice: number) {
  // Simulate the headless CMS updating the database
  const data = await fs.readFile(dbPath, 'utf8');
  const store = JSON.parse(data) as StoreData;
  const productIndex = store.products.findIndex((p) => p.id === id);
  
  if (productIndex !== -1) {
    store.products[productIndex].price = newPrice;
    await fs.writeFile(dbPath, JSON.stringify(store, null, 2));
  }
}

export const getLayout = unstable_cache(
  async (): Promise<LayoutItem[]> => {
    const data = await getStoreData();
    return data.layout || [];
  },
  ['store-layout'],
  { tags: ['layout'] }
);

export const getContent = unstable_cache(
  async (): Promise<StoreContent> => {
    const data = await getStoreData();
    return data.content || { heroTitle: "", heroSubtitle: "" };
  },
  ['store-content'],
  { tags: ['content'] }
);

export async function updateLayoutDB(newLayout: LayoutItem[], newContent: StoreContent) {
  const data = await fs.readFile(dbPath, 'utf8');
  const store = JSON.parse(data) as StoreData;
  store.layout = newLayout;
  store.content = newContent;
  await fs.writeFile(dbPath, JSON.stringify(store, null, 2));
}
