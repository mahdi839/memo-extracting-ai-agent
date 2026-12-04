import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, Trash2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { deleteCategory } from "./actions";

export default async function DeleteCategoryConfirm({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const categoryId = Number(id);

  if (!Number.isInteger(categoryId)) {
    notFound();
  }

  const category = await prisma.category.findUnique({
    where: { id: categoryId },
    include: { _count: { select: { products: true } } },
  });

  if (!category) {
    notFound();
  }

  const productCount = category._count.products;

  return (
    <Card className="gap-0 py-0 shadow-xl shadow-primary/5">
      <CardContent className="flex gap-4 py-6">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <AlertTriangle className="size-5" />
        </span>
        <div>
          <h2 className="text-base font-semibold">Delete “{category.name}”?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {productCount > 0
              ? `${productCount} product(s) use this category. They will NOT be deleted, they will just have no category. `
              : "No products use this category. "}
            This cannot be undone.
          </p>
        </div>
      </CardContent>

      <CardFooter className="border-t bg-muted/40 py-4">
        <form action={deleteCategory.bind(null, category.id)} className="flex w-full justify-end gap-3">
          <Button asChild variant="outline" size="lg">
            <Link href="/categories">Cancel</Link>
          </Button>
          <Button type="submit" size="lg" className="bg-destructive text-white hover:bg-destructive/90">
            <Trash2 />
            Yes, delete
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}