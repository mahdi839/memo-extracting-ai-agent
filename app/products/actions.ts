"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import { productSchema } from "@/lib/validations/product";

export type ProductFormState = {
    errors?: Record<string, string[] | undefined>;
    values?: Record<string, string>;
};

export async function createProduct(
    prevState: ProductFormState,
    formData: FormData,
): Promise<ProductFormState> {
    const values = Object.fromEntries(formData) as Record<string, string>;
    const result = productSchema.safeParse(values);

    if (!result.success) {
        return { errors: z.flattenError(result.error).fieldErrors, values };
    }

    const { categoryName, ...data } = result.data;

    try {
        await prisma.product.create({
            data: {
                ...data,
                category: categoryName
                    ? {
                        connectOrCreate: {
                            where: { name: categoryName },
                            create: { name: categoryName },
                        },
                    }
                    : undefined,
            },
        });
    } catch (error) {
        if (
            error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === "P2002"
        ) {
            return { 
                errors: { sku: ["A product with this SKU already exists"] },
                 values
                };
        }
        throw error;
    }

    revalidatePath("/products");
    redirect("/products");
}