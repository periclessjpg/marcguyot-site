import Image from "next/image";
import Link from "next/link";
import { groupByYear, type Painting } from "@/lib/paintings";
import { Reveal } from "./Reveal";

/**
 * Grille de la galerie, regroupée par année.
 * Chaque rangée a une hauteur égale et chaque tableau garde ses vraies
 * proportions (portrait, paysage, carré) : aucun recadrage.
 */
export function GalleryGrid({ paintings }: { paintings: Painting[] }) {
  const groups = groupByYear(paintings);

  return (
    <div className="mx-auto max-w-7xl px-6 md:px-10">
      {/* Accès rapide aux années */}
      {groups.length > 1 && (
        <nav aria-label="Années" className="mb-16 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {groups.map(([year]) => (
            <a
              key={year}
              href={`#annee-${year}`}
              className="font-serif text-xl text-encre/60 transition-colors hover:text-ocre"
            >
              {year}
            </a>
          ))}
        </nav>
      )}

      <div className="space-y-24">
        {groups.map(([year, items]) => (
          <section key={year} id={`annee-${year}`} aria-labelledby={`titre-${year}`}>
            <h2
              id={`titre-${year}`}
              className="mb-10 flex items-center gap-6 font-serif text-3xl font-light text-encre"
            >
              {year}
              <span className="h-px flex-1 bg-encre/10" aria-hidden />
            </h2>

            {/* Rangées « justifiées » : la largeur de chaque tableau dépend de ses proportions */}
            <ul className="flex flex-wrap gap-x-6 gap-y-12 [--row:15rem] md:gap-x-10 md:[--row:18rem]">
              {items.map((p, i) => {
                const ratio = p.width / p.height;
                return (
                  <li
                    key={p.slug}
                    id={p.slug}
                    style={{ flexGrow: ratio, flexBasis: `calc(var(--row) * ${ratio})` }}
                  >
                    <Reveal delay={Math.min(i % 4, 3) * 0.06}>
                      <Link href={`/galerie/${p.slug}`} className="group block">
                        <div
                          className="relative overflow-hidden bg-sable shadow-[0_1px_2px_rgba(42,36,32,0.08),0_8px_24px_-12px_rgba(42,36,32,0.25)]"
                          style={{ aspectRatio: `${p.width} / ${p.height}` }}
                        >
                          <Image
                            src={p.src}
                            alt={`${p.title}, ${p.year}`}
                            fill
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            placeholder="blur"
                            blurDataURL={p.blurDataURL}
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                        <p className="mt-4 font-serif text-lg leading-snug text-encre transition-colors group-hover:text-ocre">
                          {p.title}
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-encre/50">
                          {p.year}
                          {p.format && <span className="normal-case tracking-normal"> · {p.format}</span>}
                        </p>
                      </Link>
                    </Reveal>
                  </li>
                );
              })}
              {/* Élément invisible qui empêche la dernière rangée d'être étirée */}
              <li aria-hidden className="h-0 grow-[10]" />
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
