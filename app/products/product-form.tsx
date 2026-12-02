"use client";

import type { ReactNode } from "react";
import { useActionState } from "react";
import Link from "next/link";
import { AlertCircle, Loader2 } from "lucide-react";
import Field, { TextareaField } from "@/components/field";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardFooter } from "@/components/ui/card";
import type { ProductFormState } from "./actions";

type ProductFormProps = {
  action: (
    prevState: ProductFormState,
    formData: FormData,
  ) => Promise<ProductFormState>;
  categories: string[];
  submitLabel: string;
  defaultValues?: Record<string, string>;
};

export default function ProductForm({
  action,
  categories,
  submitLabel,
  defaultValues = {},
}: ProductFormProps) {
  const [state, formAction, pending] = useActionState(action, {});
  const values = state.values ?? defaultValues;
  const errors = state.errors ?? {};
  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form action={formAction}>
      <Card className="gap-0 py-0 shadow-sm shadow-primary/5">
        {hasErrors && (
          <div className="border-b p-4">
            <Alert variant="destructive">
              <AlertCircle />
              <AlertTitle>Some fields need your attention</AlertTitle>
              <AlertDescription>Fix the highlighted fields and try again.</AlertDescription>
            </Alert>
          </div>
        )}

        <FormSection
          title="Basic information"
          description="What the product is and how you identify it."
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Field
                label="Product name"
                name="name"
                required
                placeholder="e.g. Ball Pen"
                defaultValue={values.name}
                errors={errors.name}
              />
            </div>
            <Field
              label="SKU"
              name="sku"
              placeholder="e.g. STA-001"
              hint="Optional. Must be unique."
              defaultValue={values.sku}
              errors={errors.sku}
            />
            <Field
              label="Category"
              name="categoryName"
              list="category-options"
              placeholder="Pick or type a new one"
              hint="New names create a new category."
              defaultValue={values.categoryName}
              errors={errors.categoryName}
            />
            <datalist id="category-options">
              {categories.map((category) => (
                <option key={category} value={category} />
              ))}
            </datalist>
          </div>
        </FormSection>

        <FormSection title="Pricing & stock" description="Whole numbers only.">
          <div className="grid gap-5 sm:grid-cols-3">
            <Field
              label="Price"
              name="price"
              type="number"
              min={0}
              required
              placeholder="0"
              defaultValue={values.price}
              errors={errors.price}
            />
            <Field
              label="Quantity"
              name="quantity"
              type="number"
              min={0}
              defaultValue={values.quantity ?? "0"}
              errors={errors.quantity}
            />
            <Field
              label="Unit"
              name="unit"
              placeholder="pcs, kg, box"
              defaultValue={values.unit}
              errors={errors.unit}
            />
          </div>
        </FormSection>

        <FormSection title="Details" description="Anything else worth remembering.">
          <TextareaField
            label="Description"
            name="description"
            placeholder="Optional notes about this product"
            defaultValue={values.description}
            errors={errors.description}
          />
        </FormSection>

        <CardFooter className="justify-end gap-3 border-t bg-muted/40 py-4">
          <Button asChild variant="outline" size="lg">
            <Link href="/products">Cancel</Link>
          </Button>
          <Button type="submit" size="lg" disabled={pending} className="min-w-32">
            {pending && <Loader2 className="animate-spin" />}
            {pending ? "Saving..." : submitLabel}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}

type FormSectionProps = {
  title: string;
  description: string;
  children: ReactNode;
};

function FormSection({ title, description, children }: FormSectionProps) {
  return (
    <section className="grid gap-6 border-b px-6 py-6 last-of-type:border-b-0 lg:grid-cols-3">
      <div>
        <h2 className="text-sm font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="lg:col-span-2">{children}</div>
    </section>
  );
}
