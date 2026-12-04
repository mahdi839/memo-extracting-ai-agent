"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import { categorySchema } from "@/lib/validations/category";
import type { CategoryFormState } from "../../actions";

export async function updateCategory(
  id: number,
  prevState: CategoryFormState,
  formData: FormData,
): Promise<CategoryFormState> {
  const values = Object.fromEntries(formData) as Record<string, string>;
  const result = categorySchema.safeParse(values);

  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors, values };
  }

  try {
    await prisma.category.update({ where: { id }, data: result.data });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { errors: { name: ["A category with this name already exists"] }, values };
    }
    throw error;
  }

  revalidatePath("/categories");
  revalidatePath("/products");
  redirect("/categories?success=category-updated");
}