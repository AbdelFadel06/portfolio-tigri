"use client";

import { CircleAlert, CircleCheck } from "lucide-react";
import {
  useActionState,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { HONEYPOT_FIELD, initialFormState, type FormState } from "@/lib/forms/state";
import { Turnstile } from "./turnstile";

type Props = {
  action: (state: FormState, data: FormData) => Promise<FormState>;
  submitLabel: string;
  pendingLabel: string;
  successTitle: string;
  children: (state: FormState) => ReactNode;
};

/** Base commune des formulaires : envoi, erreurs, champ piège et anti-robot. */
export function SecureForm({
  action,
  submitLabel,
  pendingLabel,
  successTitle,
  children,
}: Props) {
  const [state, formAction, pending] = useActionState(action, initialFormState);
  // Le script anti-robot n'est chargé que si le visiteur commence à écrire
  const [started, setStarted] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
    if (state.status === "error") {
      const form = formRef.current;
      const target =
        form?.querySelector<HTMLElement>("[aria-invalid=true]") ??
        form?.querySelector<HTMLElement>("[role=alert]");
      target?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start gap-3 rounded-3xl bg-badge p-6.5 outline-none md:p-9"
      >
        <CircleCheck size={32} aria-hidden="true" className="text-accent" />
        <p className="font-serif text-2xl font-medium">{successTitle}</p>
        <p className="leading-[1.65] text-muted">{state.message}</p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      // Les messages d'erreur viennent du serveur, traduits et lus par les lecteurs d'écran
      noValidate
      onFocusCapture={() => setStarted(true)}
      className="flex flex-col gap-5"
    >
      {state.message && (
        <p
          role="alert"
          tabIndex={-1}
          className="flex items-start gap-2.5 rounded-xl border border-danger bg-white p-4 text-[15px] text-danger outline-none"
        >
          <CircleAlert size={20} aria-hidden="true" className="mt-0.5 shrink-0" />
          {state.message}
        </p>
      )}
      {/* La clé réaffiche la saisie : React vide le formulaire après chaque envoi */}
      <div key={state.attempt} className="flex flex-col gap-5">
        {children(state)}
        <div aria-hidden="true" className="absolute -left-[9999px]">
          <label htmlFor={HONEYPOT_FIELD}>Website</label>
          <input
            id={HONEYPOT_FIELD}
            name={HONEYPOT_FIELD}
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        {siteKey && <Turnstile siteKey={siteKey} active={started} />}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-7 py-3 text-[15px] font-semibold text-white transition-colors duration-200 enabled:hover:bg-accent-dark disabled:opacity-60 sm:self-start"
      >
        {pending ? pendingLabel : submitLabel}
      </button>
    </form>
  );
}
