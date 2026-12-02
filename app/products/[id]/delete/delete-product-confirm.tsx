import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, Trash2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { deleteProduct } from "./actions";

export default async function DeleteProductConfirm({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const productId = Number(id);

  if (!Number.isInteger(productId)) {
    notFound();
  }

  const product = await prisma.product.findUnique({
    where: { id: productId },
    select: { id: true, name: true, sku: true },
  });

  if (!product) {
    notFound();
  }

  return (
    <Card className="max-w-lg gap-0 py-0 shadow-sm shadow-primary/5">
      <CardContent className="flex gap-4 py-6">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <AlertTriangle className="size-5" />
        </span>
        <div>
          <h2 className="text-base font-semibold">Delete “{product.name}”?</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {product.sku ? (
              <>
                SKU <span className="font-mono">{product.sku}</span> will be removed.{" "}
              </>
            ) : null}
            This permanently deletes the product and cannot be undone.
          </p>
        </div>
      </CardContent>

      <CardFooter className="border-t bg-muted/40 py-4">
        <form action={deleteProduct.bind(null, product.id)} className="flex w-full justify-end gap-3">
          <Button asChild variant="outline" size="lg">
            <Link href="/products">Cancel</Link>
          </Button>
          <Button
            type="submit"
            size="lg"
            className="bg-destructive text-white hover:bg-destructive/90"
          >
            <Trash2 />
            Yes, delete
          </Button>
        </form>
      </CardFooter>
    </Card>
  );
}
