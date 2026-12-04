import "server-only";
import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { cacheLife } from "next/cache";
import tableauxData from "@/content/tableaux.json";

/**
 * Lecture automatique des tableaux.
 *
 * Il suffit de déposer une image dans `public/tableaux/`, nommée ainsi :
 *     AAAA - Titre du tableau.jpg      (ex. « 2025 - Chevaux en Camargue.jpg »)
 *
 * Le site en déduit l'année et le titre, puis trie du plus récent au plus ancien
 * (et par ordre alphabétique pour une même année).
 * Formats acceptés : .jpg, .jpeg, .png, .webp, .avif
 * Les fichiers qui ne respectent pas ce format sont ignorés (avec un avertissement).
 */

export type Painting = {
  /** Identifiant utilisé dans l'adresse : /galerie/2025-chevaux-en-camargue */
  slug: string;
  title: string;
  year: number;
  /** Chemin public de l'image, ex. /tableaux/2025%20-%20Chevaux.jpg */
  src: string;
  width: number;
  height: number;
  /** Minuscule version floue affichée pendant le chargement */
  blurDataURL: string;
  /** Technique, ex. « Acrylique sur toile » (content/tableaux.json) */
  technique: string;
  /** Format, ex. « 73 × 60 cm », ou null s'il n'est pas renseigné (content/tableaux.json) */
  format: string | null;
  /** Couleur dominante du tableau (ex. « #3b6fb0 »), calculée à partir de l'image */
  color: string;
};

const toHex = (c: { r: number; g: number; b: number }) =>
  `#${[c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;

/**
 * Couleur dominante d'un tableau : on range les pixels par teinte (12 familles :
 * rouges, ocres, jaunes, verts, bleus…), chaque pixel comptant d'autant plus
 * qu'il est vif. La famille la plus forte donne la couleur (moyenne de ses pixels).
 * Ainsi un tableau bleu et ocre donne un vrai bleu ou un vrai ocre, pas un gris.
 */
async function dominantColor(file: string) {
  const { data } = await sharp(file).resize(48, 48, { fit: "inside" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const buckets = Array.from({ length: 12 }, () => ({ w: 0, r: 0, g: 0, b: 0 }));
  let all = { r: 0, g: 0, b: 0, n: 0 };
  for (let i = 0; i < data.length; i += 3) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    all = { r: all.r + r, g: all.g + g, b: all.b + b, n: all.n + 1 };
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const chroma = max - min;
    if (chroma < 25 || max < 40) continue; // gris, noirs et blancs ignorés
    let hue = max === r ? ((g - b) / chroma) % 6 : max === g ? (b - r) / chroma + 2 : (r - g) / chroma + 4;
    if (hue < 0) hue += 6;
    const bucket = buckets[Math.floor(hue * 2) % 12];
    const w = chroma * chroma; // les couleurs vives pèsent beaucoup plus
    bucket.w += w;
    bucket.r += r * w;
    bucket.g += g * w;
    bucket.b += b * w;
  }
  const best = buckets.reduce((a, b) => (b.w > a.w ? b : a));
  if (best.w === 0) return toHex({ r: all.r / all.n, g: all.g / all.n, b: all.b / all.n });
  return toHex({ r: best.r / best.w, g: best.g / best.w, b: best.b / best.w });
}

/**
 * Informations complémentaires de chaque tableau, rangées par nom de fichier.
 * La technique commune s'applique à tous, sauf si un tableau indique la sienne.
 */
type Details = { technique?: string; format?: string };
const details = new Map(
  Object.entries(tableauxData.tableaux as Record<string, Details>).map(([file, d]) => [file.normalize("NFC"), d]),
);

const FOLDER = path.join(process.cwd(), "public", "tableaux");
const IMAGE_EXTENSION = /\.(jpe?g|png|webp|avif)$/i;
const FILE_PATTERN = /^(\d{4})\s*[-–—]\s*(.+?)\.(jpe?g|png|webp|avif)$/i;

/** Transforme un titre en morceau d'adresse web : « Fête à Nîmes » → « fete-a-nimes » */
function slugify(text: string) {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // retire les accents
    .toLowerCase()
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function readPainting(file: string) {
  // Les fichiers envoyés depuis un Mac peuvent coder les accents différemment.
  const match = file.normalize("NFC").match(FILE_PATTERN);
  if (!match) {
    console.warn(`[tableaux] Fichier ignoré (nom non reconnu) : « ${file} ». Format attendu : « AAAA - Titre.jpg »`);
    return null;
  }

  const year = Number(match[1]);
  const title = match[2].trim();
  const image = sharp(path.join(FOLDER, file));
  const meta = await image.metadata();
  // Tient compte de l'orientation des photos prises au téléphone.
  const { width, height } = meta.autoOrient;
  const blur = await image.autoOrient().resize(16, 16, { fit: "inside" }).webp({ quality: 40 }).toBuffer();
  const extra = details.get(file.normalize("NFC")) ?? {};

  return {
    title,
    year,
    baseSlug: `${year}-${slugify(title)}`,
    src: `/tableaux/${encodeURIComponent(file)}`,
    width,
    height,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
    technique: extra.technique?.trim() || tableauxData.technique,
    format: extra.format?.trim() || null,
    color: await dominantColor(path.join(FOLDER, file)),
  };
}

/** Liste de tous les tableaux, du plus récent au plus ancien. */
export async function getPaintings(): Promise<Painting[]> {
  "use cache";
  // Le contenu ne change qu'à chaque nouvelle publication du site.
  cacheLife("max");

  let files: string[] = [];
  try {
    files = await readdir(FOLDER);
  } catch {
    return []; // dossier absent : galerie vide
  }

  // Seules les images sont lues (le README.md du dossier est ignoré).
  const images = files.filter((f) => !f.startsWith(".") && IMAGE_EXTENSION.test(f));
  const read = await Promise.all(images.map(readPainting));
  const paintings = read
    .filter((p) => p !== null)
    .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title, "fr"));

  // Si deux tableaux ont le même titre et la même année, on ajoute -2, -3…
  const used = new Map<string, number>();
  return paintings.map(({ baseSlug, ...p }) => {
    const n = (used.get(baseSlug) ?? 0) + 1;
    used.set(baseSlug, n);
    return { ...p, slug: n === 1 ? baseSlug : `${baseSlug}-${n}` };
  });
}

/** Un tableau, avec le précédent et le suivant (pour la navigation). */
export async function getPainting(slug: string) {
  const paintings = await getPaintings();
  const index = paintings.findIndex((p) => p.slug === slug);
  if (index === -1) return null;
  return {
    painting: paintings[index],
    previous: paintings[index - 1] ?? null,
    next: paintings[index + 1] ?? null,
    position: index + 1,
    total: paintings.length,
  };
}

/** « Acrylique sur toile · 73 × 60 cm » (ou seulement la technique si le format manque). */
export function describe(p: Pick<Painting, "technique" | "format">) {
  return [p.technique, p.format].filter(Boolean).join(" · ");
}

/** Regroupe les tableaux par année : [[2026, [...]], [2025, [...]], …] */
export function groupByYear(paintings: Painting[]) {
  const groups = new Map<number, Painting[]>();
  for (const p of paintings) {
    groups.set(p.year, [...(groups.get(p.year) ?? []), p]);
  }
  return [...groups.entries()];
}
