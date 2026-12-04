import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import FlashToast from "@/components/flash-toast";
import PageHeader from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import CategoryTable from "./category-table";

export const metadata: Metadata = { title: "Categories" };

export default function CategoriesPage() {
  return (
    <div className="w-full px-4 py-6 md:px-6 lg:px-8">
      <Suspense fallback={null}>
        <FlashToast />
      </Suspense>
      <PageHeader
        title="Categories"
        description="Group your products."
        action={
          <Button asChild size="lg" className="shadow-md shadow-primary/20">
            <Link href="/categories/new"><Plus />Add category</Link>
          </Button>
        }
      />
      <Suspense fallback={<Skeleton className="h-64 rounded-xl" />}>
        <CategoryTable />
      </Suspense>
    </div>
  );
}