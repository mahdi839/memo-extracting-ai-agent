import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { buttonStyles } from "@/components/button-styles";
import { AlertIcon, TrashIcon } from "@/components/icons";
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
    <div className="max-w-lg overflow-hidden rounded-2xl border border-white/80 bg-white/85 shadow-xl shadow-indigo-950/5 ring-1 ring-indigo-950/5 backdrop-blur-sm">
      <div className="flex gap-4 px-6 py-6">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400">
          <AlertIcon className="size-5" />
        </span>
        <div>
          <h2 className="text-base font-semibold text-zinc-900 dark:text-white">
            Delete “{product.name}”?
          </h2>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {product.sku ? (
              <>
                SKU <span className="font-mono">{product.sku}</span> will be removed.{" "}
              </>
            ) : null}
            This permanently deletes the product and cannot be undone.
          </p>
        </div>
      </div>

      <form
        action={deleteProduct.bind(null, product.id)}
        className="flex justify-end gap-3 border-t border-zinc-200 bg-zinc-50/70 px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900/60"
      >
        <Link href="/products" className={buttonStyles({ variant: "secondary" })}>
          Cancel
        </Link>
        <button type="submit" className={buttonStyles({ variant: "danger" })}>
          <TrashIcon />
          Yes, delete
        </button>
      </form>
    </div>
  );
}
