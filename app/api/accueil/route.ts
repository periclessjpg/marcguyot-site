import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { MAX_HERO_PAINTINGS } from "@/lib/hero";

/**
 * Enregistre les tableaux du grand écran d'accueil dans content/accueil.json.
 * Utilisé par l'éditeur /admin/accueil.
 *
 * SÉCURITÉ : ne fonctionne qu'en développement (npm run dev, sur ton ordinateur).
 * Sur le site en ligne, cette adresse répond « introuvable ».
 */
export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return new Response("Introuvable", { status: 404 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }

  const list = (body as { tableaux?: unknown })?.tableaux;
  if (!Array.isArray(list) || list.length > MAX_HERO_PAINTINGS || !list.every((x) => typeof x === "string")) {
    return Response.json({ error: `Liste invalide (${MAX_HERO_PAINTINGS} tableaux au maximum).` }, { status: 400 });
  }

  // Chaque nom doit correspondre à une image réellement présente dans public/tableaux.
  const existing = new Set(
    (await readdir(path.join(process.cwd(), "public", "tableaux"))).map((f) => f.normalize("NFC")),
  );
  const tableaux = [...new Set(list.map((x) => x.normalize("NFC")))];
  const unknown = tableaux.filter((name) => !existing.has(name));
  if (unknown.length > 0) {
    return Response.json({ error: `Tableau introuvable : ${unknown.join(", ")}` }, { status: 400 });
  }

  await writeFile(
    path.join(process.cwd(), "content", "accueil.json"),
    `${JSON.stringify({ tableaux }, null, 2)}\n`,
    "utf8",
  );
  return Response.json({ ok: true, tableaux });
}
