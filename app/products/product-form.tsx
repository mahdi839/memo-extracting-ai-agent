"use client";

import type { ReactNode } from "react";
import { useActionState } from "react";
import Link from "next/link";
import Field, { TextareaField } from "@/components/field";
import { buttonStyles } from "@/components/button-styles";
import { AlertIcon, SpinnerIcon } from "@/components/icons";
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
    <form
      action={formAction}
      className="overflow-hidden rounded-2xl border border-white/80 bg-white/85 shadow-xl shadow-indigo-950/5 ring-1 ring-indigo-950/5 backdrop-blur-sm"
    >
      {hasErrors && (
        <div className="flex items-center gap-2 border-b border-red-200 bg-red-50 px-6 py-3 text-sm text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-300">
          <AlertIcon className="size-4 shrink-0" />
          Please fix the highlighted fields and try again.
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

      <div className="flex items-center justify-end gap-3 border-t border-zinc-200 bg-zinc-50/70 px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900/60">
        <Link href="/products" className={buttonStyles({ variant: "secondary" })}>
          Cancel
        </Link>
        <button type="submit" disabled={pending} className={buttonStyles()}>
          {pending && <SpinnerIcon />}
          {pending ? "Saving..." : submitLabel}
        </button>
      </div>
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
    <section className="grid gap-6 border-b border-zinc-200 px-6 py-6 last-of-type:border-b-0 lg:grid-cols-3 dark:border-zinc-800">
      <div>
        <h2 className="text-sm font-semibold text-zinc-900 dark:text-white">{title}</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">{description}</p>
      </div>
      <div className="lg:col-span-2">{children}</div>
    </section>
  );
}
