"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@/generated/prisma/client";
import { categorySchema } from "@/lib/validations/category";

export type CategoryFormState = {
  errors?: Record<string, string[] | undefined>;
  values?: Record<string, string>;
};

export async function createCategory(
  prevState: CategoryFormState,
  formData: FormData,
): Promise<CategoryFormState> {
  const values = Object.fromEntries(formData) as Record<string, string>;
  const result = categorySchema.safeParse(values);

  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors, values };
  }

  try {
    await prisma.category.create({ data: result.data });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      return { errors: { name: ["A category with this name already exists"] }, values };
    }
    throw error;
  }

  revalidatePath("/categories");
  redirect("/categories?success=category-created");
}