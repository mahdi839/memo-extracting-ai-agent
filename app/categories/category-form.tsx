"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2, Tag } from "lucide-react";
import { TextField } from "@/components/form-fields";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import type { CategoryFormState } from "./actions";

type CategoryFormProps = {
  action: (prevState: CategoryFormState, formData: FormData) => Promise<CategoryFormState>;
  submitLabel: string;
  defaultValues?: Record<string, string>;
};

export default function CategoryForm({ action, submitLabel, defaultValues = {} }: CategoryFormProps) {
  const [state, formAction, pending] = useActionState(action, {});
  const values = state.values ?? defaultValues;
  const errors = state.errors ?? {};

  return (
    <form action={formAction}>
      <Card className="gap-0 overflow-hidden py-0 shadow-xl shadow-primary/5">
        <div className="h-1 bg-linear-to-r from-primary via-[#a23a7c] to-[#d98bb9]" />
        <CardContent className="px-6 py-5">
          <TextField
            label="Category name"
            name="name"
            icon={Tag}
            required
            placeholder="e.g. Stationery"
            defaultValue={values.name}
            errors={errors.name}
          />
        </CardContent>
        <CardFooter className="justify-end gap-3 border-t bg-muted/40 px-6 py-3">
          <Button asChild variant="outline" size="lg" className="bg-white">
            <Link href="/categories">Cancel</Link>
          </Button>
          <Button type="submit" size="lg" disabled={pending} className="min-w-32 shadow-md shadow-primary/25">
            {pending && <Loader2 className="animate-spin" />}
            {pending ? "Saving..." : submitLabel}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}