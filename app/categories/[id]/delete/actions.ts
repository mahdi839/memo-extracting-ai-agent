"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export async function deleteCategory(id: number) {
  await prisma.category.delete({ where: { id } });

  revalidatePath("/categories");
  revalidatePath("/products");
  redirect("/categories?success=category-deleted");
}