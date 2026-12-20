import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);

/** Lien interne : une page fixe, ou un modèle d'URL avec ses paramètres */
export type Href = Parameters<typeof getPathname>[0]["href"];
