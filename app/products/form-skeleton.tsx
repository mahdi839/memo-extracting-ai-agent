import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function SkeletonField() {
  return (
    <div className="space-y-2">
      <Skeleton className="h-3.5 w-20" />
      <Skeleton className="h-10" />
    </div>
  );
}

export default function FormSkeleton() {
  return (
    <Card className="gap-0 overflow-hidden py-0 shadow-xl shadow-primary/5">
      <div className="h-1 bg-muted" />
      <CardContent className="space-y-6 px-6 py-5">
        <div className="space-y-3">
          <Skeleton className="h-5 w-40" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="sm:col-span-2">
              <SkeletonField />
            </div>
            <SkeletonField />
            <SkeletonField />
          </div>
        </div>
        <div className="space-y-3">
          <Skeleton className="h-5 w-40" />
          <div className="grid gap-4 sm:grid-cols-3">
            <SkeletonField />
            <SkeletonField />
            <SkeletonField />
          </div>
        </div>
        <div className="space-y-3">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-16" />
        </div>
      </CardContent>
      <CardFooter className="justify-end gap-3 border-t bg-muted/40 px-6 py-3">
        <Skeleton className="h-9 w-20" />
        <Skeleton className="h-9 w-36" />
      </CardFooter>
    </Card>
  );
}
