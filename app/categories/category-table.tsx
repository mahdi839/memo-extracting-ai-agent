import Link from "next/link";
import { Pencil, Plus, Tags, Trash2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium" });

export default async function CategoryTable() {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { products: true } } },
  });

  if (categories.length === 0) {
    return (
      <Card className="items-center py-16 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-accent text-primary">
          <Tags className="size-6" />
        </span>
        <p className="text-sm text-muted-foreground">No categories yet.</p>
        <Button asChild size="lg">
          <Link href="/categories/new"><Plus />Add category</Link>
        </Button>
      </Card>
    );
  }

  return (
    <Card className="gap-0 py-0 shadow-sm shadow-primary/5">
      <CardHeader className="border-b py-4">
        <CardTitle>All categories</CardTitle>
        <CardDescription>{categories.length} categories</CardDescription>
      </CardHeader>
      <CardContent className="px-0">
        <Table>
          <TableHeader className="bg-muted/60">
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-6">Name</TableHead>
              <TableHead>Products</TableHead>
              <TableHead>Created</TableHead>
              <TableHead className="pr-6 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category) => (
              <TableRow key={category.id}>
                <TableCell className="py-3 pl-6 font-medium">{category.name}</TableCell>
                <TableCell>
                  <Badge variant="outline">{category._count.products}</Badge>
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {dateFormat.format(category.createdAt)}
                </TableCell>
                <TableCell className="pr-6">
                  <div className="flex justify-end gap-2">
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/categories/${category.id}/edit`}><Pencil />Edit</Link>
                    </Button>
                    <Button asChild variant="destructive" size="sm">
                      <Link href={`/categories/${category.id}/delete`}><Trash2 />Delete</Link>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}