import { notFound } from "next/navigation";

// Toute URL inconnue affiche la page 404 traduite
export default function CatchAllPage() {
  notFound();
}
