"use client";

import type { ReactNode } from "react";
import { FieldError, TextAreaField, TextField } from "@/components/ui/form-field";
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
  /** Contient un lien vers la politique de confidentialité */
  consentLabel: ReactNode;
};

export function TestimonialForm({ action, labels, consentLabel }: Props) {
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
            />
            <TextField
              name="organization"
              label={labels.organization}
              error={errors?.organization}
              defaultValue={values?.organization}
              autoComplete="organization"
              maxLength={120}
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
          <div className="flex flex-col gap-1.5">
            <label className="flex min-h-11 items-start gap-3 py-2 text-[15px] leading-[1.55] text-muted">
              <input
                type="checkbox"
                name="consent"
                defaultChecked={values?.consent === "on"}
                required
                aria-invalid={errors?.consent ? true : undefined}
                aria-describedby={errors?.consent ? "consent-error" : undefined}
                className="mt-0.5 size-5 shrink-0 accent-accent"
              />
              <span>{consentLabel}</span>
            </label>
            <FieldError name="consent" error={errors?.consent} />
          </div>
        </>
      )}
    </SecureForm>
  );
}
