import { ArrowRight } from "lucide-react";

/** Pilule : texte, flèche dans un rond à droite. */
const variants = {
  accent: {
    button: "bg-accent text-white hover:bg-accent-dark",
    circle: "bg-white text-accent",
  },
  light: {
    button: "bg-white text-ink hover:bg-badge",
    circle: "bg-accent text-white",
  },
  outline: {
    button: "border border-line-strong bg-white text-ink hover:border-accent",
    circle: "bg-accent text-white",
  },
  /** Bouton secondaire sur fond vert */
  onDark: {
    button: "border border-white/50 text-white hover:border-white hover:bg-white/10",
    circle: "bg-white text-accent",
  },
};

export type ButtonVariant = keyof typeof variants;

export const buttonClass = (variant: ButtonVariant = "accent") =>
  `group inline-flex min-h-12 items-center justify-between gap-4 rounded-full py-1.5 pr-1.5 pl-6 text-sm font-semibold transition-colors duration-200 ${variants[variant].button}`;

export function ButtonArrow({ variant = "accent" }: { variant?: ButtonVariant }) {
  return (
    <span
      aria-hidden="true"
      className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5 ${variants[variant].circle}`}
    >
      <ArrowRight size={18} />
    </span>
  );
}
