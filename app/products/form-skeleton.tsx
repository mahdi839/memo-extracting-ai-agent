import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function FormSkeleton() {
  return (
    <Card className="gap-0 py-0">
      {[0, 1, 2].map((section) => (
        <div key={section} className="grid gap-6 border-b px-6 py-6 lg:grid-cols-3">
          <div className="space-y-2">
            <Skeleton className="h-3.5 w-32" />
            <Skeleton className="h-3 w-48" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2">
            <Skeleton className="h-10" />
            <Skeleton className="h-10" />
          </div>
        </div>
      ))}
      <div className="flex justify-end gap-3 px-6 py-4">
        <Skeleton className="h-9 w-20" />
        <Skeleton className="h-9 w-32" />
      </div>
    </Card>
  );
}
