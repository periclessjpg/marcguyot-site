"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type DragEvent } from "react";
import { AnimatePresence, Reorder, motion } from "motion/react";

const MAX = 12;

type EditorPainting = {
  file: string;
  title: string;
  year: number;
  src: string;
  blurDataURL: string;
  ratio: number;
};

type Props = {
  paintings: EditorPainting[];
  /** Choix actuellement enregistré dans content/accueil.json */
  saved: string[];
  /** Ce qui s'affiche quand aucun choix n'est enregistré */
  automatic: string[];
};

type Status = { kind: "idle" | "saving" | "saved" | "error"; message?: string };

/**
 * Éditeur des tableaux qui défilent sur l'accueil :
 * - clic sur un tableau de la liste : l'ajoute ou le retire ;
 * - glisser un tableau de la liste vers la zone du haut : l'ajoute ;
 * - glisser les tableaux de la zone du haut entre eux : change l'ordre ;
 * - « Enregistrer » : écrit le choix dans content/accueil.json.
 */
export function HeroEditor({ paintings, saved, automatic }: Props) {
  const [selected, setSelected] = useState<string[]>(saved);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [dragOver, setDragOver] = useState(false);
  const [year, setYear] = useState<number | null>(null);

  const byFile = useMemo(() => new Map(paintings.map((p) => [p.file, p])), [paintings]);
  const years = useMemo(() => [...new Set(paintings.map((p) => p.year))], [paintings]);
  const visible = year ? paintings.filter((p) => p.year === year) : paintings;
  const changed = JSON.stringify(selected) !== JSON.stringify(saved);
  const full = selected.length >= MAX;

  function toggle(file: string) {
    setStatus({ kind: "idle" });
    setSelected((s) => (s.includes(file) ? s.filter((f) => f !== file) : s.length >= MAX ? s : [...s, file]));
  }

  function add(file: string) {
    setStatus({ kind: "idle" });
    setSelected((s) => (s.includes(file) || s.length >= MAX || !byFile.has(file) ? s : [...s, file]));
  }

  function onDrop(e: DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.getData("text/x-tableau");
    if (file) add(file);
  }

  async function save() {
    setStatus({ kind: "saving" });
    try {
      const res = await fetch("/api/accueil", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tableaux: selected }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Erreur inconnue");
      setStatus({ kind: "saved" });
      // Le fichier est relu par le serveur de développement : on recharge pour repartir du choix enregistré.
      window.setTimeout(() => window.location.reload(), 900);
    } catch (e) {
      setStatus({ kind: "error", message: e instanceof Error ? e.message : String(e) });
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 md:px-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-ocre">Mode édition · sur ton ordinateur uniquement</p>
          <h1 className="mt-2 font-serif text-4xl font-light text-encre md:text-5xl">Tableaux de l&apos;accueil</h1>
          <p className="mt-3 max-w-2xl text-encre/70">
            Clique sur un tableau (ou fais-le glisser dans la zone ci-dessous) pour l&apos;ajouter au diaporama.
            Fais glisser les tableaux de la zone pour changer leur ordre. Les formats paysage rendent le mieux en
            plein écran.
          </p>
        </div>
        <Link href="/" className="text-sm uppercase tracking-[0.2em] text-encre/60 hover:text-ocre">
          ← Voir l&apos;accueil
        </Link>
      </div>

      {/* Zone de dépôt + ordre */}
      <section
        aria-label="Tableaux qui défilent sur l'accueil"
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        className={`sticky top-24 z-20 mt-8 rounded-sm border-2 border-dashed p-5 backdrop-blur-md transition-colors md:top-28 ${
          dragOver ? "border-ocre bg-ocre/10" : "border-encre/15 bg-creme/90"
        }`}
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-encre/70">
            <strong className="font-medium text-encre">Défilent sur l&apos;accueil :</strong>{" "}
            {selected.length === 0 ? "choix automatique (5 paysages les plus récents)" : `${selected.length} / ${MAX}`}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {selected.length > 0 && (
              <button
                type="button"
                onClick={() => setSelected([])}
                className="border border-encre/20 px-4 py-2 text-xs uppercase tracking-[0.15em] text-encre/70 hover:border-ocre hover:text-ocre"
              >
                Revenir au choix automatique
              </button>
            )}
            {changed && (
              <button
                type="button"
                onClick={() => setSelected(saved)}
                className="border border-encre/20 px-4 py-2 text-xs uppercase tracking-[0.15em] text-encre/70 hover:border-ocre hover:text-ocre"
              >
                Annuler les changements
              </button>
            )}
            <button
              type="button"
              onClick={save}
              disabled={!changed || status.kind === "saving"}
              className="bg-encre px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-creme transition-colors hover:bg-ocre disabled:cursor-not-allowed disabled:opacity-40"
            >
              {status.kind === "saving" ? "Enregistrement…" : "Enregistrer"}
            </button>
          </div>
        </div>

        {selected.length === 0 ? (
          <div className="flex gap-3 overflow-x-auto pb-2 opacity-50" title="Choix automatique">
            {automatic.map((file) => {
              const p = byFile.get(file);
              return p ? <Thumb key={file} painting={p} className="h-24" /> : null;
            })}
            <p className="self-center whitespace-nowrap px-4 text-sm italic text-encre/70">
              ← Glisse ou clique des tableaux pour faire ton propre choix
            </p>
          </div>
        ) : (
          <Reorder.Group axis="x" values={selected} onReorder={setSelected} className="flex gap-3 overflow-x-auto pb-2">
            <AnimatePresence initial={false}>
              {selected.map((file, i) => {
                const p = byFile.get(file);
                if (!p) return null;
                return (
                  <Reorder.Item
                    key={file}
                    value={file}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    whileDrag={{ scale: 1.05, zIndex: 10 }}
                    className="relative shrink-0 cursor-grab active:cursor-grabbing"
                  >
                    <Thumb painting={p} className="h-24" />
                    <span className="absolute left-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-encre text-xs text-creme">
                      {i + 1}
                    </span>
                    <button
                      type="button"
                      aria-label={`Retirer ${p.title}`}
                      onPointerDown={(e) => e.stopPropagation()}
                      onClick={() => toggle(file)}
                      className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-creme/90 text-sm text-encre shadow hover:bg-ocre hover:text-creme"
                    >
                      ×
                    </button>
                  </Reorder.Item>
                );
              })}
            </AnimatePresence>
          </Reorder.Group>
        )}

        <AnimatePresence>
          {status.kind === "saved" && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-3 text-sm text-etang">
              ✓ Enregistré dans content/accueil.json. Pense au commit et au push pour le mettre en ligne.
            </motion.p>
          )}
          {status.kind === "error" && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-3 text-sm text-ocre">
              ✗ {status.message}
            </motion.p>
          )}
          {full && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-3 text-sm text-encre/60">
              Maximum atteint ({MAX} tableaux).
            </motion.p>
          )}
        </AnimatePresence>
      </section>

      {/* Filtre par année */}
      <div className="mt-10 flex flex-wrap gap-2">
        {[null, ...years].map((y) => (
          <button
            key={y ?? "tous"}
            type="button"
            onClick={() => setYear(y)}
            className={`px-4 py-1.5 text-sm transition-colors ${
              year === y ? "bg-encre text-creme" : "border border-encre/15 text-encre/70 hover:border-ocre hover:text-ocre"
            }`}
          >
            {y ?? "Tous"}
          </button>
        ))}
      </div>

      {/* Tous les tableaux */}
      <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {visible.map((p) => {
          const position = selected.indexOf(p.file);
          const isSelected = position !== -1;
          return (
            <li key={p.file}>
              <button
                type="button"
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData("text/x-tableau", p.file);
                  e.dataTransfer.effectAllowed = "copy";
                }}
                onClick={() => toggle(p.file)}
                disabled={!isSelected && full}
                aria-pressed={isSelected}
                className={`group relative block w-full text-left transition-opacity disabled:cursor-not-allowed disabled:opacity-40 ${
                  isSelected ? "" : "hover:opacity-90"
                }`}
              >
                <div
                  className={`relative aspect-[4/3] overflow-hidden bg-sable ring-offset-2 ring-offset-creme transition-shadow ${
                    isSelected ? "ring-2 ring-ocre" : "group-hover:ring-1 group-hover:ring-encre/30"
                  }`}
                >
                  <Image
                    src={p.src}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 50vw, 16vw"
                    placeholder="blur"
                    blurDataURL={p.blurDataURL}
                    draggable={false}
                    className="pointer-events-none object-cover"
                  />
                  {isSelected && (
                    <span className="absolute left-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-ocre text-xs text-creme">
                      {position + 1}
                    </span>
                  )}
                  {p.ratio <= 1.15 && (
                    <span className="absolute bottom-2 right-2 bg-encre/70 px-2 py-0.5 text-[0.65rem] uppercase tracking-wider text-creme">
                      {p.ratio < 0.9 ? "Portrait" : "Carré"}
                    </span>
                  )}
                </div>
                <p className="mt-2 truncate font-serif text-sm text-encre">{p.title}</p>
                <p className="text-xs text-encre/50">{p.year}</p>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Thumb({ painting, className = "" }: { painting: EditorPainting; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden bg-sable ${className}`}
      style={{ aspectRatio: String(Math.min(Math.max(painting.ratio, 0.75), 2)) }}
    >
      <Image
        src={painting.src}
        alt={painting.title}
        fill
        sizes="200px"
        placeholder="blur"
        blurDataURL={painting.blurDataURL}
        draggable={false}
        className="pointer-events-none object-cover"
      />
    </div>
  );
}
