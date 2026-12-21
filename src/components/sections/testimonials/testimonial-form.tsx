"use client";

import type { ReactNode } from "react";
import { TextAreaField, TextField } from "@/components/ui/form-field";
import { SecureForm } from "@/components/ui/secure-form";
import type { FormState } from "@/lib/forms/state";

type Props = {
  action: (state: FormState, data: FormData) => Promise<FormState>;
  labels: Record<
    | "name"
    | "role"
    | "organization"
    | "quote"
    | "quoteHint"
    | "submit"
    | "pending"
    | "successTitle",
    string
  >;
  /** Avertissement sur la publication, avec un lien vers la politique de confidentialité */
  notice: ReactNode;
};

export function TestimonialForm({ action, labels, notice }: Props) {
  return (
    <SecureForm
      action={action}
      submitLabel={labels.submit}
      pendingLabel={labels.pending}
      successTitle={labels.successTitle}
    >
      {({ errors, values }) => (
        <>
          <TextField
            name="name"
            label={labels.name}
            error={errors?.name}
            defaultValue={values?.name}
            autoComplete="name"
            maxLength={100}
            required
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField
              name="role"
              label={labels.role}
              error={errors?.role}
              defaultValue={values?.role}
              autoComplete="organization-title"
              maxLength={120}
              required
            />
            <TextField
              name="organization"
              label={labels.organization}
              error={errors?.organization}
              defaultValue={values?.organization}
              autoComplete="organization"
              maxLength={120}
              required
            />
          </div>
          <TextAreaField
            name="quote"
            label={labels.quote}
            hint={labels.quoteHint}
            error={errors?.quote}
            defaultValue={values?.quote}
            maxLength={1500}
            required
          />
          <p className="text-sm leading-[1.6] text-muted">{notice}</p>
        </>
      )}
    </SecureForm>
  );
}
