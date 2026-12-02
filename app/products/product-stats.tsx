import type { LucideIcon } from "lucide-react";
import { Boxes, Package, Sparkles, Tags } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const numberFormat = new Intl.NumberFormat("en-US");

type Stat = {
  label: string;
  hint: string;
  value: number;
  icon: LucideIcon;
  className: string;
};

export default async function ProductStats() {
  const [productCount, categoryCount, stock, memoCount] = await Promise.all([
    prisma.product.count(),
    prisma.category.count(),
    prisma.product.aggregate({ _sum: { quantity: true } }),
    prisma.product.count({ where: { source: { not: "MANUAL" } } }),
  ]);

  const stats: Stat[] = [
    {
      label: "Total products",
      hint: "In your catalog",
      value: productCount,
      icon: Package,
      className: "from-[#6f1e51] to-[#a8467f] shadow-[#6f1e51]/30",
    },
    {
      label: "Categories",
      hint: "Product groups",
      value: categoryCount,
      icon: Tags,
      className: "from-[#3b1f74] to-[#7c4dcc] shadow-[#3b1f74]/30",
    },
    {
      label: "Units in stock",
      hint: "Across all products",
      value: stock._sum.quantity ?? 0,
      icon: Boxes,
      className: "from-[#0f5b5c] to-[#1f9e93] shadow-[#0f5b5c]/30",
    },
    {
      label: "Added from memos",
      hint: "Read by the AI agent",
      value: memoCount,
      icon: Sparkles,
      className: "from-[#9a4a0c] to-[#e0912f] shadow-[#9a4a0c]/30",
    },
  ];

  return (
    <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <Card
          key={stat.label}
          className={`relative overflow-hidden bg-linear-to-br text-white shadow-lg ring-0 ${stat.className}`}
        >
          <div className="pointer-events-none absolute -top-10 -right-10 size-32 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -right-4 -bottom-14 size-28 rounded-full bg-white/5" />

          <CardContent className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white/80">{stat.label}</p>
              <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">
                {numberFormat.format(stat.value)}
              </p>
              <p className="mt-1 text-xs text-white/60">{stat.hint}</p>
            </div>
            <span className="flex size-11 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/20 backdrop-blur-sm">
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
          <CardContent className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-8 w-16" />
              <Skeleton className="h-3 w-28" />
            </div>
            <Skeleton className="size-11 rounded-xl" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
