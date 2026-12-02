import Link from "next/link";
import { prisma } from "@/lib/prisma";
import type { ProductSource } from "@/generated/prisma/client";
import { buttonStyles } from "@/components/button-styles";
import { PackageIcon, PencilIcon, PlusIcon, TrashIcon } from "@/components/icons";

const sourceBadges: Record<ProductSource, { label: string; className: string }> = {
  MANUAL: {
    label: "Manual",
    className: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
  },
  MEMO_DASHBOARD: {
    label: "Memo · Dashboard",
    className: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300",
  },
  MEMO_WHATSAPP: {
    label: "Memo · WhatsApp",
    className: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300",
  },
};

const numberFormat = new Intl.NumberFormat("en-US");

const cardClass =
  "overflow-hidden rounded-2xl border border-white/80 bg-white/85 shadow-xl shadow-indigo-950/5 ring-1 ring-indigo-950/5 backdrop-blur-sm";

export default async function ProductTable() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  if (products.length === 0) {
    return (
      <div className={`${cardClass} flex flex-col items-center px-6 py-16 text-center`}>
        <span className="flex size-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-300">
          <PackageIcon className="size-6" />
        </span>
        <h2 className="mt-4 text-base font-semibold text-zinc-900 dark:text-white">
          No products yet
        </h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Add your first product to start building your catalog.
        </p>
        <Link href="/products/new" className={`${buttonStyles()} mt-6`}>
          <PlusIcon />
          Add product
        </Link>
      </div>
    );
  }

  return (
    <div className={cardClass}>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-indigo-100 bg-indigo-50/60 text-xs tracking-wide text-zinc-500 uppercase dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
            <tr>
              <th className="px-5 py-3 font-medium">Product</th>
              <th className="px-5 py-3 font-medium">Category</th>
              <th className="px-5 py-3 text-right font-medium">Price</th>
              <th className="px-5 py-3 text-right font-medium">Stock</th>
              <th className="px-5 py-3 font-medium">Source</th>
              <th className="px-5 py-3 text-right font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {products.map((product) => {
              const source = sourceBadges[product.source];

              return (
                <tr
                  key={product.id}
                  className="transition-colors hover:bg-indigo-50/40 dark:hover:bg-zinc-800/40"
                >
                  <td className="px-5 py-4">
                    <p className="font-medium text-zinc-900 dark:text-white">{product.name}</p>
                    <p className="mt-0.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      {product.sku ?? "No SKU"}
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    {product.category ? (
                      <span className="inline-flex rounded-md border border-zinc-200 px-2 py-0.5 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">
                        {product.category.name}
                      </span>
                    ) : (
                      <span className="text-xs text-zinc-400 italic dark:text-zinc-500">
                        Uncategorized
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-right font-medium text-zinc-900 tabular-nums dark:text-white">
                    {numberFormat.format(product.price)}
                  </td>
                  <td className="px-5 py-4 text-right text-zinc-700 tabular-nums dark:text-zinc-300">
                    {numberFormat.format(product.quantity)}
                    {product.unit && (
                      <span className="ml-1 text-zinc-400 dark:text-zinc-500">{product.unit}</span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${source.className}`}
                    >
                      {source.label}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      <Link
                        href={`/products/${product.id}/edit`}
                        className={buttonStyles({ variant: "secondary", size: "sm" })}
                      >
                        <PencilIcon className="size-3.5" />
                        Edit
                      </Link>
                      <Link
                        href={`/products/${product.id}/delete`}
                        className={buttonStyles({ variant: "dangerSoft", size: "sm" })}
                      >
                        <TrashIcon className="size-3.5" />
                        Delete
                      </Link>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="border-t border-zinc-200 px-5 py-3 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        {products.length} {products.length === 1 ? "product" : "products"}
      </div>
    </div>
  );
}

export function ProductTableSkeleton() {
  return (
    <div className={cardClass}>
      <div className="h-10 border-b border-zinc-200 bg-zinc-50/80 dark:border-zinc-800 dark:bg-zinc-900" />
      <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
        {[0, 1, 2, 3].map((row) => (
          <div key={row} className="flex items-center gap-6 px-5 py-4">
            <div className="flex-1 space-y-2">
              <div className="h-3.5 w-40 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-3 w-20 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800/60" />
            </div>
            <div className="h-5 w-20 animate-pulse rounded bg-zinc-100 dark:bg-zinc-800/60" />
            <div className="h-3.5 w-14 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-8 w-36 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-800/60" />
          </div>
        ))}
      </div>
    </div>
  );
}
