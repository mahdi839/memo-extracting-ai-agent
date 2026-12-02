import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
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
    select: { id: true, name: true },
  });

  if (!product) {
    notFound();
  }

  return (
    <div className="flex max-w-xl flex-col gap-4">
      <p>
        Are you sure you want to delete <strong>{product.name}</strong>?
        This cannot be undone.
      </p>

      <form action={deleteProduct.bind(null, product.id)} className="flex gap-3">
        <button
          type="submit"
          className="rounded bg-red-600 px-4 py-2 text-sm font-medium text-white"
        >
          Yes, delete
        </button>
        <Link
          href="/products"
          className="rounded border border-foreground/20 px-4 py-2 text-sm"
        >
          Cancel
        </Link>
      </form>
    </div>
  );
}