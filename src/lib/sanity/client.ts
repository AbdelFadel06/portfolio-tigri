import { createClient, type QueryParams } from "next-sanity";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
if (!projectId) {
  throw new Error("NEXT_PUBLIC_SANITY_PROJECT_ID is missing (see .env.example)");
}

export const client = createClient({
  projectId,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2025-02-19",
  perspective: "published",
  // Le cache est géré par Next : le CDN de Sanity pourrait renvoyer une
  // ancienne version juste après une publication
  useCdn: false,
});

/** Les tags correspondent aux types de documents Sanity. */
export function sanityFetch<T>(
  query: string,
  params: QueryParams,
  tags: string[],
): Promise<T> {
  return client.fetch<T>(query, params, {
    next: {
      tags,
      // Filet de sécurité d'une heure, en plus du webhook (étape 10)
      revalidate: process.env.NODE_ENV === "development" ? 0 : 3600,
    },
  });
}
