import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import PageHeader from "@/components/page-header";
import { Button } from "@/components/ui/button";
import ProductStats, { ProductStatsSkeleton } from "./product-stats";
import ProductTable, { ProductTableSkeleton } from "./product-table";

export const metadata: Metadata = {
  title: "Products",
};

export default function ProductsPage() {
  return (
    <div className="w-full px-4 py-6 md:px-6 lg:px-8">
      <PageHeader
        title="Products"
        description="Manage your product catalog."
        action={
          <Button asChild size="lg" className="shadow-md shadow-primary/20">
            <Link href="/products/new">
              <Plus />
              Add product
            </Link>
          </Button>
        }
      />

      <Suspense fallback={<ProductStatsSkeleton />}>
        <ProductStats />
      </Suspense>

      <Suspense fallback={<ProductTableSkeleton />}>
        <ProductTable />
      </Suspense>
    </div>
  );
}
