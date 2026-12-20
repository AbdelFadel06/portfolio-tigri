import "server-only";
import { client } from "./client";

/** Client avec droit d'écriture ; null si le jeton n'est pas configuré. */
export function getWriteClient() {
  const token = process.env.SANITY_WRITE_TOKEN;
  if (!token) {
    console.error("SANITY_WRITE_TOKEN is missing");
    return null;
  }
  return client.withConfig({ token });
}
