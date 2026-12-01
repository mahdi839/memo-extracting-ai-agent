import { z } from "zod";

const optionalText = z
  .string()
  .trim()
  .transform((value) => (value === "" ? undefined : value))
  .optional();

export const productSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  sku: optionalText,
  categoryName: optionalText,
  price: z.coerce
    .number()
    .int("Price must be a whole number")
    .min(0, "Price can't be negative"),
  quantity: z.coerce
    .number()
    .int("Quantity must be a whole number")
    .min(0, "Quantity can't be negative"),
  unit: optionalText,
  description: optionalText,
});

export type ProductInput = z.infer<typeof productSchema>;