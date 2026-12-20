"use client";

import type { ReactNode } from "react";
import { TextAreaField, TextField } from "@/components/ui/form-field";
import { SecureForm } from "@/components/ui/secure-form";
import type { FormState } from "@/lib/forms/state";

type Props = {
  action: (state: FormState, data: FormData) => Promise<FormState>;
  labels: Record<
    | "lastName"
    | "firstName"
    | "email"
    | "subject"
    | "message"
    | "submit"
    | "pending"
    | "successTitle",
    string
  >;
  /** Contient un lien vers la politique de confidentialité */
  privacyNotice: ReactNode;
};

export function ContactForm({ action, labels, privacyNotice }: Props) {
  return (
    <SecureForm
      action={action}
      submitLabel={labels.submit}
      pendingLabel={labels.pending}
      successTitle={labels.successTitle}
    >
      {({ errors, values }) => (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField
              name="lastName"
              label={labels.lastName}
              error={errors?.lastName}
              defaultValue={values?.lastName}
              autoComplete="family-name"
              maxLength={80}
              required
            />
            <TextField
              name="firstName"
              label={labels.firstName}
              error={errors?.firstName}
              defaultValue={values?.firstName}
              autoComplete="given-name"
              maxLength={80}
              required
            />
          </div>
          <TextField
            name="email"
            type="email"
            label={labels.email}
            error={errors?.email}
            defaultValue={values?.email}
            autoComplete="email"
            maxLength={254}
            required
          />
          <TextField
            name="subject"
            label={labels.subject}
            error={errors?.subject}
            defaultValue={values?.subject}
            maxLength={150}
          />
          <TextAreaField
            name="message"
            label={labels.message}
            error={errors?.message}
            defaultValue={values?.message}
            maxLength={5000}
            required
          />
          <p className="text-sm leading-relaxed text-subtle">{privacyNotice}</p>
        </>
      )}
    </SecureForm>
  );
}
