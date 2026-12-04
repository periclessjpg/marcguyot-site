import accueil from "@/content/accueil.json";
import type { Painting } from "./paintings";

/**
 * Tableaux qui défilent en plein écran sur l'accueil.
 * Le choix est enregistré dans content/accueil.json (noms de fichiers, dans l'ordre),
 * modifiable avec l'éditeur visuel /admin/accueil (npm run dev uniquement)
 * ou directement sur GitHub. Liste vide : choix automatique.
 */
export const MAX_HERO_PAINTINGS = 12;

/** Nom du fichier d'un tableau, ex. « 2026 - Les Arlesiennes.jpg ». */
export const fileName = (p: Painting) => decodeURIComponent(p.src.split("/").pop() ?? "");

/** Le choix enregistré (noms de fichiers). */
export const savedHeroFiles = (accueil.tableaux as string[]).slice(0, MAX_HERO_PAINTINGS);

/** Tableaux du grand écran : le choix enregistré, sinon les 5 paysages les plus récents. */
export function pickHeroPaintings(paintings: Painting[]) {
  const chosen = savedHeroFiles
    .map((name) => paintings.find((p) => fileName(p) === name.normalize("NFC")))
    .filter((p): p is Painting => Boolean(p));
  if (chosen.length > 0) return chosen;
  return autoHeroPaintings(paintings);
}

/** Choix automatique : les 5 tableaux au format paysage les plus récents. */
export function autoHeroPaintings(paintings: Painting[]) {
  const landscapes = paintings.filter((p) => p.width / p.height > 1.15);
  return (landscapes.length > 0 ? landscapes : paintings).slice(0, 5);
}
