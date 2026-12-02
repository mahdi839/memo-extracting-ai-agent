import type { ReactNode } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type FieldShellProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  errors?: string[];
  children: ReactNode;
};

function FieldShell({ id, label, required, hint, errors, children }: FieldShellProps) {
  const hasErrors = Boolean(errors?.length);

  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-destructive">*</span>}
      </Label>
      {children}
      {hasErrors
        ? errors?.map((error) => (
            <p key={error} id={`${id}-error`} className="text-xs font-medium text-destructive">
              {error}
            </p>
          ))
        : hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  errors?: string[];
  list?: string;
  placeholder?: string;
  required?: boolean;
  hint?: string;
  min?: number;
};

export default function Field({
  label,
  name,
  type = "text",
  defaultValue,
  errors,
  list,
  placeholder,
  required,
  hint,
  min,
}: FieldProps) {
  const id = `field-${name}`;
  const hasErrors = Boolean(errors?.length);

  return (
    <FieldShell id={id} label={label} required={required} hint={hint} errors={errors}>
      <Input
        id={id}
        name={name}
        type={type}
        defaultValue={defaultValue}
        list={list}
        placeholder={placeholder}
        required={required}
        min={min}
        aria-invalid={hasErrors || undefined}
        aria-describedby={hasErrors ? `${id}-error` : undefined}
        className="h-10 bg-white"
      />
    </FieldShell>
  );
}

type TextareaFieldProps = {
  label: string;
  name: string;
  defaultValue?: string;
  errors?: string[];
  placeholder?: string;
  hint?: string;
  rows?: number;
};

export function TextareaField({
  label,
  name,
  defaultValue,
  errors,
  placeholder,
  hint,
  rows = 4,
}: TextareaFieldProps) {
  const id = `field-${name}`;
  const hasErrors = Boolean(errors?.length);

  return (
    <FieldShell id={id} label={label} hint={hint} errors={errors}>
      <Textarea
        id={id}
        name={name}
        rows={rows}
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-invalid={hasErrors || undefined}
        className="bg-white"
      />
    </FieldShell>
  );
}
