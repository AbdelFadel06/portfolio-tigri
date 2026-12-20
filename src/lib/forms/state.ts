/** État renvoyé par les Server Actions des formulaires */
export type FormState = {
  status: "idle" | "success" | "error";
  /** Message général, déjà traduit */
  message?: string;
  /** Messages par champ, déjà traduits */
  errors?: Record<string, string>;
  /** Saisie à réafficher après une erreur */
  values?: Record<string, string>;
  /** Change à chaque envoi : un jeton Turnstile ne sert qu'une fois */
  attempt: number;
};

export const initialFormState: FormState = { status: "idle", attempt: 0 };

/** Champ invisible : seuls les robots le remplissent. */
export const HONEYPOT_FIELD = "website";
export const TURNSTILE_FIELD = "cf-turnstile-response";
