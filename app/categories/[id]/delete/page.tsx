import type { Metadata } from "next";
import { Suspense } from "react";
import { Trash2 } from "lucide-react";
import BackButton from "@/components/back-button";
import PageHeader from "@/components/page-header";
import { Skeleton } from "@/components/ui/skeleton";
import DeleteCategoryConfirm from "./delete-category-confirm";

export const metadata: Metadata = { title: "Delete category" };

export default function DeleteCategoryPage({ params }: PageProps<"/categories/[id]/delete">) {
  return (
    <div className="w-full px-4 py-6 md:px-6 lg:px-8">
      <BackButton href="/categories" label="Back to categories" />
      <div className="mx-auto mt-4 w-full max-w-3xl">
        <PageHeader icon={Trash2} title="Delete category" centered />
        <Suspense fallback={<Skeleton className="h-48 rounded-xl" />}>
          <DeleteCategoryConfirm params={params} />
        </Suspense>
      </div>
    </div>
  );
}