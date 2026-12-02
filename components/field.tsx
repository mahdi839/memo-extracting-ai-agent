type FieldProps = {
  label: string;
  name: string;
  type?: string;
  defaultValue?: string;
  errors?: string[];
  list?: string;
  placeholder?: string;
  required?: boolean;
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
}: FieldProps) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-sm font-medium">{label}</span>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        list={list}
        placeholder={placeholder}
        required={required}
        className="rounded border border-foreground/20 bg-transparent px-3 py-2"
      />
      {errors?.map((error) => (
        <span key={error} className="text-sm text-red-600">
          {error}
        </span>
      ))}
    </label>
  );
}
