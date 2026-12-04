import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import CategoryForm from "@/app/categories/category-form";
import { updateCategory } from "./actions";

export default async function EditCategoryForm({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const categoryId = Number(id);

  if (!Number.isInteger(categoryId)) {
    notFound();
  }

  const category = await prisma.category.findUnique({ where: { id: categoryId } });

  if (!category) {
    notFound();
  }

  return (
    <CategoryForm
      action={updateCategory.bind(null, category.id)}
      submitLabel="Save changes"
      defaultValues={{ name: category.name }}
    />
  );
}