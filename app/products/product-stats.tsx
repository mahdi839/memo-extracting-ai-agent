import type { LucideIcon } from "lucide-react";
import { Boxes, Package, Sparkles, Tags } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const numberFormat = new Intl.NumberFormat("en-US");

export default async function ProductStats() {
  const [productCount, categoryCount, stock, memoCount] = await Promise.all([
    prisma.product.count(),
    prisma.category.count(),
    prisma.product.aggregate({ _sum: { quantity: true } }),
    prisma.product.count({ where: { source: { not: "MANUAL" } } }),
  ]);

  const stats: { label: string; value: number; icon: LucideIcon }[] = [
    { label: "Total products", value: productCount, icon: Package },
    { label: "Categories", value: categoryCount, icon: Tags },
    { label: "Units in stock", value: stock._sum.quantity ?? 0, icon: Boxes },
    { label: "Added from memos", value: memoCount, icon: Sparkles },
  ];

  return (
    <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="shadow-sm shadow-primary/5">
          <CardContent className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                {numberFormat.format(stat.value)}
              </p>
            </div>
            <span className="flex size-10 items-center justify-center rounded-xl bg-accent text-primary">
              <stat.icon className="size-5" />
            </span>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function ProductStatsSkeleton() {
  return (
    <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {[0, 1, 2, 3].map((item) => (
        <Card key={item}>
          <CardContent className="flex items-center justify-between gap-4">
            <div className="space-y-2">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-6 w-14" />
            </div>
            <Skeleton className="size-10 rounded-xl" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
