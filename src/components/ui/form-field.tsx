import type { ComponentProps } from "react";

type BaseProps = {
  name: string;
  label: string;
  hint?: string;
  error?: string;
};

const controlClass =
  "w-full rounded-none border bg-white px-4 py-3 text-base text-ink transition-colors duration-200 focus:border-accent";

function getControlProps({ name, hint, error }: BaseProps) {
  const describedBy = [hint && `${name}-hint`, error && `${name}-error`]
    .filter(Boolean)
    .join(" ");
  return {
    id: name,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy || undefined,
    className: `${controlClass} ${error ? "border-danger" : "border-control"}`,
  } as const;
}

export function FieldError({ name, error }: { name: string; error?: string }) {
  return error ? (
    <p id={`${name}-error`} className="text-sm font-medium text-danger">
      {error}
    </p>
  ) : null;
}

function Wrapper({
  children,
  ...field
}: BaseProps & { children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={field.name} className="text-[13px] font-semibold tracking-[.08em] uppercase">
        {field.label}
      </label>
      {field.hint && (
        <p id={`${field.name}-hint`} className="text-sm text-subtle">
          {field.hint}
        </p>
      )}
      {children}
      <FieldError name={field.name} error={field.error} />
    </div>
  );
}

export function TextField({
  name,
  label,
  hint,
  error,
  ...props
}: BaseProps & Omit<ComponentProps<"input">, "name">) {
  const field = { name, label, hint, error };
  return (
    <Wrapper {...field}>
      <input type="text" {...props} {...getControlProps(field)} />
    </Wrapper>
  );
}

export function TextAreaField({
  name,
  label,
  hint,
  error,
  ...props
}: BaseProps & Omit<ComponentProps<"textarea">, "name">) {
  const field = { name, label, hint, error };
  return (
    <Wrapper {...field}>
      <textarea rows={6} {...props} {...getControlProps(field)} />
    </Wrapper>
  );
}
