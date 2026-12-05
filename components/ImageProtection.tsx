"use client";

import { useEffect } from "react";

/**
 * Protection des tableaux contre les gestes courants de copie :
 * - clic droit (« Enregistrer l'image sous… », « Copier l'image ») bloqué sur les images ;
 * - glisser-déposer d'une image vers le bureau ou un autre onglet bloqué ;
 * - copie (Ctrl + C) bloquée quand la sélection contient une image.
 * L'appui long sur téléphone et la sélection sont bloqués en CSS (voir globals.css).
 *
 * Aucune protection n'est totale sur le web (une capture d'écran reste possible),
 * mais cela décourage la grande majorité des visiteurs.
 */
export function ImageProtection() {
  useEffect(() => {
    const isImage = (target: EventTarget | null) =>
      target instanceof Element && (target.tagName === "IMG" || target.closest("[data-protected]") !== null);

    const block = (e: Event) => {
      if (isImage(e.target)) e.preventDefault();
    };
    const blockCopy = (e: ClipboardEvent) => {
      const selection = window.getSelection();
      if (!selection || selection.rangeCount === 0) return;
      const fragment = selection.getRangeAt(0).cloneContents();
      if (fragment.querySelector("img")) e.preventDefault();
    };

    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", block);
    document.addEventListener("copy", blockCopy);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("dragstart", block);
      document.removeEventListener("copy", blockCopy);
    };
  }, []);

  return null;
}
