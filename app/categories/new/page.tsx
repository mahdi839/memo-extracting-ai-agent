import type { Metadata } from "next";
import { FolderPlus } from "lucide-react";
import BackButton from "@/components/back-button";
import PageHeader from "@/components/page-header";
import CategoryForm from "../category-form";
import { createCategory } from "../actions";

export const metadata: Metadata = { title: "Add category" };

export default function NewCategoryPage() {
  return (
    <div className="w-full px-4 py-6 md:px-6 lg:px-8">
      <BackButton href="/categories" label="Back to categories" />
      <div className="mx-auto mt-4 w-full max-w-xl">
        <PageHeader icon={FolderPlus} title="Add category" centered />
        <CategoryForm action={createCategory} submitLabel="Add category" />
      </div>
    </div>
  );
}