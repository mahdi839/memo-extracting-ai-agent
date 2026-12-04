import type { Metadata } from "next";
import { Suspense } from "react";
import { FolderPen } from "lucide-react";
import BackButton from "@/components/back-button";
import PageHeader from "@/components/page-header";
import { Skeleton } from "@/components/ui/skeleton";
import EditCategoryForm from "./edit-category-form";

export const metadata: Metadata = { title: "Edit category" };

export default function EditCategoryPage({ params }: PageProps<"/categories/[id]/edit">) {
  return (
    <div className="w-full px-4 py-6 md:px-6 lg:px-8">
      <BackButton href="/categories" label="Back to categories" />
      <div className="mx-auto mt-4 w-full max-w-xl">
        <PageHeader icon={FolderPen} title="Edit category" centered />
        <Suspense fallback={<Skeleton className="h-40 rounded-xl" />}>
          <EditCategoryForm params={params} />
        </Suspense>
      </div>
    </div>
  );
}