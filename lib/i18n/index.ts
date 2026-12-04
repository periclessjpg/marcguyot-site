import { fr } from "./fr";

/**
 * Renvoie les textes du site. Pour l'instant, seul le français existe.
 * Quand l'anglais sera ajouté, cette fonction choisira la bonne langue.
 */
export function getDictionary() {
  return fr;
}

export type { Dictionary } from "./fr";
