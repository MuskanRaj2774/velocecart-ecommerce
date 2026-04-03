"use server";

import { revalidateTag, revalidatePath } from "next/cache";
import { updateProductPriceDB } from "@/lib/db";

export async function simulateCMSPriceUpdate(productId: string, newPrice: number) {
  // Update the JSON file
  await updateProductPriceDB(productId, newPrice);
  
  // ISR: Revalidate only the specific tags to update instantly across the site
  // This is the core magic of Incremental Static Regeneration in Next.js!
  revalidateTag('products');
  revalidatePath(`/product/${productId}`, 'page');
  revalidatePath(`/`, 'layout');
}

export async function simulateCMSLayoutUpdate(newLayout: any[], newContent: any) {
  const { updateLayoutDB } = await import('@/lib/db');
  await updateLayoutDB(newLayout, newContent);
  revalidateTag('layout');
  revalidateTag('content');
  revalidatePath(`/`, 'layout');
}
