"use client";

import { useActionState } from "react";
import Link from "next/link";
import Field from "@/components/field";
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

  return (
    <form action={formAction} className="flex max-w-xl flex-col gap-4">
      <Field label="Name *" name="name" defaultValue={values.name} errors={errors.name} />
      <Field label="SKU" name="sku" defaultValue={values.sku} errors={errors.sku} />

      <Field
        label="Category"
        name="categoryName"
        list="category-options"
        placeholder="Pick one or type a new category"
        defaultValue={values.categoryName}
        errors={errors.categoryName}
      />
      <datalist id="category-options">
        {categories.map((category) => (
          <option key={category} value={category} />
        ))}
      </datalist>

      <div className="grid grid-cols-2 gap-4">
        <Field
          label="Price *"
          name="price"
          type="number"
          required
          defaultValue={values.price}
          errors={errors.price}
        />
        <Field
          label="Quantity"
          name="quantity"
          type="number"
          defaultValue={values.quantity ?? "0"}
          errors={errors.quantity}
        />
      </div>

      <Field
        label="Unit"
        name="unit"
        placeholder="pcs, kg, box..."
        defaultValue={values.unit}
        errors={errors.unit}
      />

      <label className="flex flex-col gap-1">
        <span className="text-sm font-medium">Description</span>
        <textarea
          name="description"
          rows={3}
          defaultValue={values.description}
          className="rounded border border-foreground/20 bg-transparent px-3 py-2"
        />
      </label>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-foreground px-4 py-2 text-sm font-medium text-background disabled:opacity-50"
        >
          {pending ? "Saving..." : submitLabel}
        </button>
        <Link
          href="/products"
          className="rounded border border-foreground/20 px-4 py-2 text-sm"
        >
          Cancel
        </Link>
      </div>
    </form>
  );
}