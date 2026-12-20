/**
 * Retire les contenus de démonstration (identifiants « exemple-… »), brouillons
 * compris. Réglages du site, Accueil et À propos restent : ils se modifient à la
 * main dans le Studio.
 */
import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2025-02-19" });
const ids = await client.fetch(
  `*[_id match "exemple-*" || _id match "drafts.exemple-*"]._id`,
  {},
  { perspective: "raw" },
);
// « match » compare des mots : on revérifie le préfixe exact avant de supprimer
const demoIds = ids.filter((id) => /^(drafts\.)?exemple-/.test(id));

if (demoIds.length > 0) {
  // Une seule transaction : tout est retiré, ou rien
  await demoIds.reduce((tx, id) => tx.delete(id), client.transaction()).commit();
}
console.log(`${demoIds.length} contenus de démonstration retirés.`);
