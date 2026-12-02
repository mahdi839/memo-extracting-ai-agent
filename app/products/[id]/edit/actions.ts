"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import { productSchema } from "@/lib/validations/product";
import type { ProductFormState } from "@/app/products/actions";

export async function updateProduct(
  id: number,
  prevState: ProductFormState,
  formData: FormData,
): Promise<ProductFormState> {
  const values = Object.fromEntries(formData) as Record<string, string>;
  const result = productSchema.safeParse(values);

  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors, values };
  }

  const { categoryName, sku, unit, description, ...data } = result.data;

  try {
    await prisma.product.update({
      where: { id },
      data: {
        ...data,
        sku: sku ?? null,
        unit: unit ?? null,
        description: description ?? null,
        category: categoryName
          ? {
              connectOrCreate: {
                where: { name: categoryName },
                create: { name: categoryName },
              },
            }
          : { disconnect: true },
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return {
        errors: { sku: ["A product with this SKU already exists"] },
        values,
      };
    }
    throw error;
  }

  revalidatePath("/products");
  redirect("/products");
}