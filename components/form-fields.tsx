import type { LucideIcon } from "lucide-react";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";

function toFieldErrors(errors?: string[]) {
  return errors?.map((message) => ({ message }));
}

function RequiredMark() {
  return <span className="text-destructive">*</span>;
}

type TextFieldProps = {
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
  icon?: LucideIcon;
  suffix?: string;
};

export function TextField({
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
  icon: Icon,
  suffix,
}: TextFieldProps) {
  const id = `field-${name}`;
  const invalid = Boolean(errors?.length);

  return (
    <Field data-invalid={invalid}>
      <FieldLabel htmlFor={id}>
        {label}
        {required && <RequiredMark />}
      </FieldLabel>
      <InputGroup className="h-10 bg-white shadow-xs">
        {Icon && (
          <InputGroupAddon>
            <Icon />
          </InputGroupAddon>
        )}
        <InputGroupInput
          id={id}
          name={name}
          type={type}
          defaultValue={defaultValue}
          list={list}
          placeholder={placeholder}
          required={required}
          min={min}
          aria-invalid={invalid || undefined}
        />
        {suffix && (
          <InputGroupAddon align="inline-end">
            <InputGroupText>{suffix}</InputGroupText>
          </InputGroupAddon>
        )}
      </InputGroup>
      {invalid ? (
        <FieldError errors={toFieldErrors(errors)} />
      ) : (
        hint && <FieldDescription>{hint}</FieldDescription>
      )}
    </Field>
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
  const invalid = Boolean(errors?.length);

  return (
    <Field data-invalid={invalid}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Textarea
        id={id}
        name={name}
        rows={rows}
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-invalid={invalid || undefined}
        className="min-h-28 bg-white shadow-xs"
      />
      {invalid ? (
        <FieldError errors={toFieldErrors(errors)} />
      ) : (
        hint && <FieldDescription>{hint}</FieldDescription>
      )}
    </Field>
  );
}
