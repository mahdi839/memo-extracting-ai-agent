import type { ReactNode } from "react";

const controlBase =
  "block w-full rounded-lg border bg-white px-3 text-sm text-zinc-900 shadow-xs transition placeholder:text-zinc-400 focus:ring-4 focus:outline-none dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500";

const controlNormal =
  "border-zinc-300 focus:border-indigo-500 focus:ring-indigo-500/15 dark:border-zinc-700 dark:focus:border-indigo-400";

const controlInvalid =
  "border-red-400 focus:border-red-500 focus:ring-red-500/15 dark:border-red-500/60";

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
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
        {label}
        {required && <span className="ml-0.5 text-red-500">*</span>}
      </label>
      {children}
      {hasErrors
        ? errors?.map((error) => (
            <p key={error} id={`${id}-error`} className="text-xs font-medium text-red-600 dark:text-red-400">
              {error}
            </p>
          ))
        : hint && <p className="text-xs text-zinc-500 dark:text-zinc-400">{hint}</p>}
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
      <input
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
        className={`${controlBase} h-10 ${hasErrors ? controlInvalid : controlNormal}`}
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
      <textarea
        id={id}
        name={name}
        rows={rows}
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-invalid={hasErrors || undefined}
        className={`${controlBase} resize-y py-2.5 ${hasErrors ? controlInvalid : controlNormal}`}
      />
    </FieldShell>
  );
}
