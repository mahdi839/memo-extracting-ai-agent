"use client";

import type { ReactNode } from "react";
import { useActionState } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  AlertCircle,
  Banknote,
  Barcode,
  Boxes,
  FileText,
  Info,
  Loader2,
  Package,
  Ruler,
  Tag,
  Wallet,
} from "lucide-react";
import { TextareaField, TextField } from "@/components/form-fields";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field";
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
      <Card className="gap-0 overflow-hidden py-0 shadow-xl shadow-primary/5">
        <div className="h-1 bg-linear-to-r from-primary via-[#a23a7c] to-[#d98bb9]" />

        {hasErrors && (
          <div className="px-6 pt-6 sm:px-8">
            <Alert variant="destructive">
              <AlertCircle />
              <AlertTitle>Some fields need your attention</AlertTitle>
              <AlertDescription>Fix the highlighted fields and try again.</AlertDescription>
            </Alert>
          </div>
        )}

        <CardContent className="px-6 py-7 sm:px-8">
          <FieldGroup className="gap-8">
            <FormSection
              icon={Info}
              title="Basic information"
              description="What the product is and how you identify it."
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <TextField
                    label="Product name"
                    name="name"
                    icon={Package}
                    required
                    placeholder="e.g. Ball Pen"
                    defaultValue={values.name}
                    errors={errors.name}
                  />
                </div>
                <TextField
                  label="SKU"
                  name="sku"
                  icon={Barcode}
                  placeholder="e.g. STA-001"
                  hint="Optional. Must be unique."
                  defaultValue={values.sku}
                  errors={errors.sku}
                />
                <TextField
                  label="Category"
                  name="categoryName"
                  icon={Tag}
                  list="category-options"
                  placeholder="Pick or type a new one"
                  hint="A new name creates a new category."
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

            <FieldSeparator />

            <FormSection
              icon={Wallet}
              title="Pricing & inventory"
              description="Use whole numbers for price and quantity."
            >
              <div className="grid gap-5 sm:grid-cols-3">
                <TextField
                  label="Price"
                  name="price"
                  type="number"
                  icon={Banknote}
                  min={0}
                  required
                  placeholder="0"
                  defaultValue={values.price}
                  errors={errors.price}
                />
                <TextField
                  label="Quantity"
                  name="quantity"
                  type="number"
                  icon={Boxes}
                  min={0}
                  defaultValue={values.quantity ?? "0"}
                  errors={errors.quantity}
                />
                <TextField
                  label="Unit"
                  name="unit"
                  icon={Ruler}
                  placeholder="pcs, kg, box"
                  defaultValue={values.unit}
                  errors={errors.unit}
                />
              </div>
            </FormSection>

            <FieldSeparator />

            <FormSection
              icon={FileText}
              title="Details"
              description="Optional notes for you and your team."
            >
              <TextareaField
                label="Description"
                name="description"
                placeholder="Anything worth remembering about this product"
                defaultValue={values.description}
                errors={errors.description}
              />
            </FormSection>
          </FieldGroup>
        </CardContent>

        <CardFooter className="flex-col-reverse items-stretch gap-4 border-t bg-muted/40 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-xs text-muted-foreground">
            Fields marked <span className="text-destructive">*</span> are required.
          </p>
          <div className="flex gap-3">
            <Button asChild variant="outline" size="lg" className="flex-1 bg-white sm:flex-none">
              <Link href="/products">Cancel</Link>
            </Button>
            <Button
              type="submit"
              size="lg"
              disabled={pending}
              className="flex-1 shadow-md shadow-primary/25 sm:min-w-36 sm:flex-none"
            >
              {pending && <Loader2 className="animate-spin" />}
              {pending ? "Saving..." : submitLabel}
            </Button>
          </div>
        </CardFooter>
      </Card>
    </form>
  );
}

type FormSectionProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  children: ReactNode;
};

function FormSection({ icon: Icon, title, description, children }: FormSectionProps) {
  return (
    <FieldSet className="gap-5">
      <div className="flex items-start gap-3">
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
          <Icon className="size-4" />
        </span>
        <div>
          <FieldLegend className="mb-0.5">{title}</FieldLegend>
          <FieldDescription>{description}</FieldDescription>
        </div>
      </div>
      {children}
    </FieldSet>
  );
}
