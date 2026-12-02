import Link from "next/link";
import { Package, Pencil, Plus, Trash2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import type { ProductSource } from "@/generated/prisma/client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const sourceBadges: Record<ProductSource, { label: string; className: string }> = {
  MANUAL: { label: "Manual", className: "bg-muted text-muted-foreground" },
  MEMO_DASHBOARD: { label: "Memo · Dashboard", className: "bg-accent text-primary" },
  MEMO_WHATSAPP: { label: "Memo · WhatsApp", className: "bg-emerald-50 text-emerald-700" },
};

const numberFormat = new Intl.NumberFormat("en-US");

export default async function ProductTable() {
  const products = await prisma.product.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  if (products.length === 0) {
    return (
      <Card className="items-center py-16 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-accent text-primary">
          <Package className="size-6" />
        </span>
        <div>
          <h2 className="text-base font-semibold">No products yet</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Add your first product to start building your catalog.
          </p>
        </div>
        <Button asChild size="lg">
          <Link href="/products/new">
            <Plus />
            Add product
          </Link>
        </Button>
      </Card>
    );
  }

  return (
    <Card className="gap-0 py-0 shadow-sm shadow-primary/5">
      <CardHeader className="border-b py-4">
        <CardTitle>All products</CardTitle>
        <CardDescription>
          {products.length} {products.length === 1 ? "product" : "products"}, newest first
        </CardDescription>
      </CardHeader>
      <CardContent className="px-0">
        <Table>
          <TableHeader className="bg-muted/60">
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-6">Product</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Price</TableHead>
              <TableHead className="text-right">Stock</TableHead>
              <TableHead>Source</TableHead>
              <TableHead className="pr-6 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => {
              const source = sourceBadges[product.source];

              return (
                <TableRow key={product.id}>
                  <TableCell className="py-3 pl-6">
                    <p className="font-medium">{product.name}</p>
                    <p className="mt-0.5 font-mono text-xs text-muted-foreground">
                      {product.sku ?? "No SKU"}
                    </p>
                  </TableCell>
                  <TableCell>
                    {product.category ? (
                      <Badge variant="outline">{product.category.name}</Badge>
                    ) : (
                      <span className="text-xs text-muted-foreground italic">Uncategorized</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right font-medium tabular-nums">
                    {numberFormat.format(product.price)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {numberFormat.format(product.quantity)}
                    {product.unit && (
                      <span className="ml-1 text-muted-foreground">{product.unit}</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge className={source.className}>{source.label}</Badge>
                  </TableCell>
                  <TableCell className="pr-6">
                    <div className="flex justify-end gap-2">
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/products/${product.id}/edit`}>
                          <Pencil />
                          Edit
                        </Link>
                      </Button>
                      <Button asChild variant="destructive" size="sm">
                        <Link href={`/products/${product.id}/delete`}>
                          <Trash2 />
                          Delete
                        </Link>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

export function ProductTableSkeleton() {
  return (
    <Card className="gap-0 py-0">
      <CardHeader className="border-b py-4">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-3 w-40" />
      </CardHeader>
      <CardContent className="divide-y px-0">
        {[0, 1, 2, 3, 4].map((row) => (
          <div key={row} className="flex items-center gap-6 px-6 py-4">
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3.5 w-40" />
              <Skeleton className="h-3 w-20" />
            </div>
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-3.5 w-14" />
            <Skeleton className="h-7 w-36" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
