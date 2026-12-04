import { z } from "zod";

export const extractedProductSchema = z.object({
  name: z.string().describe("Product name exactly as written on the memo"),
  sku: z.string().nullable().describe("Product code or SKU if written, otherwise null"),
  categoryName: z.string().nullable().describe("Category if written, otherwise null"),
  price: z.number().nullable().describe("Unit price as a number without currency, or null if unreadable"),
  quantity: z.number().nullable().describe("Quantity as a number, or null if not written"),
  unit: z.string().nullable().describe("Unit such as pcs, kg, box, or null"),
  description: z.string().nullable().describe("Any extra note about this product, or null"),
});

export const memoExtractionSchema = z.object({
  products: z.array(extractedProductSchema).describe("Every product line found on the memo"),
  notes: z.string().nullable().describe("Anything unclear or unreadable on the memo, or null"),
});

export type MemoExtraction = z.infer<typeof memoExtractionSchema>;
export type ExtractedProduct = z.infer<typeof extractedProductSchema>;