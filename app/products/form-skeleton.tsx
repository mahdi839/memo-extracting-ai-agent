import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function FormSkeleton() {
  return (
    <Card className="gap-0 overflow-hidden py-0 shadow-xl shadow-primary/5">
      <div className="h-1 bg-muted" />
      <CardContent className="space-y-8 px-6 py-7 sm:px-8">
        {[2, 3, 1].map((columns, section) => (
          <div key={section} className="space-y-5">
            <div className="flex items-center gap-3">
              <Skeleton className="size-9 rounded-lg" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-36" />
                <Skeleton className="h-3 w-56" />
              </div>
            </div>
            <div className={`grid gap-5 ${columns === 3 ? "sm:grid-cols-3" : columns === 2 ? "sm:grid-cols-2" : ""}`}>
              {Array.from({ length: columns }, (_, field) => (
                <div key={field} className="space-y-2">
                  <Skeleton className="h-3.5 w-20" />
                  <Skeleton className="h-10" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
      <CardFooter className="justify-end gap-3 border-t bg-muted/40 px-6 py-4 sm:px-8">
        <Skeleton className="h-9 w-20" />
        <Skeleton className="h-9 w-36" />
      </CardFooter>
    </Card>
  );
}
