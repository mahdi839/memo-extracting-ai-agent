"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export async function deleteProduct(id: number) {
  await prisma.product.delete({
    where: { id },
  });

  revalidatePath("/products");
  redirect("/products");
}