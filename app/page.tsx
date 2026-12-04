import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { pickHeroPaintings } from "@/lib/hero";
import { getDictionary } from "@/lib/i18n";
import { getPaintings } from "@/lib/paintings";
import { site } from "@/lib/site";

/** Image de partage de l'accueil (Facebook, WhatsApp…) : le premier tableau du diaporama. */
export async function generateMetadata(): Promise<Metadata> {
  const [first] = pickHeroPaintings(await getPaintings());
  if (!first) return {};
  return {
    openGraph: {
      type: "website",
      locale: "fr_FR",
      siteName: site.name,
      images: [{ url: `/_next/image?url=${encodeURIComponent(first.src)}&w=1200&q=75`, alt: `${first.title}, ${first.year}` }],
    },
  };
}

export default async function HomePage() {
  const t = getDictionary();
  const paintings = await getPaintings();
  const recent = paintings.slice(0, 6);

  return (
    <>
      <Hero
        slides={pickHeroPaintings(paintings).map((p) => ({
          src: p.src,
          alt: `${p.title}, ${p.year}`,
          blurDataURL: p.blurDataURL,
          href: `/galerie/${p.slug}`,
          caption: `${p.title}, ${p.year}`,
        }))}
        name={site.name}
        tagline={t.site.tagline}
        intro={t.home.intro}
        cta={{ label: t.home.cta, href: "/galerie" }}
        secondaryCta={{ label: t.home.secondaryCta, href: "/artiste" }}
        scrollLabel={t.home.scroll}
        scrollTarget="decouvrir"
      />

      {/* Raccourci vers l'éditeur : seulement sur ton ordinateur (npm run dev), jamais en ligne */}
      {process.env.NODE_ENV === "development" && (
        <Link
          href="/admin/accueil"
          className="fixed bottom-5 right-5 z-40 rounded-full bg-encre px-5 py-3 text-xs uppercase tracking-[0.2em] text-creme shadow-lg transition-colors hover:bg-ocre"
        >
          ✎ Choisir les tableaux
        </Link>
      )}

      {/* Présentation courte */}
      <section id="decouvrir" className="mx-auto max-w-3xl scroll-mt-24 px-6 py-24 text-center md:py-32">
        <Reveal>
          <p className="font-serif text-3xl font-light leading-snug text-encre md:text-4xl">
            {t.home.artistTeaser}
          </p>
          <Image
            src="/signature.webp"
            alt="Signature de Marc Guyot"
            width={600}
            height={327}
            className="mx-auto mt-10 h-auto w-40 opacity-85"
          />
          <Link
            href="/artiste"
            className="mt-8 inline-block text-sm uppercase tracking-[0.2em] text-ocre underline-offset-8 hover:underline"
          >
            {t.home.artistLink} →
          </Link>
        </Reveal>
      </section>

      {/* Œuvres récentes */}
      {recent.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 md:px-10" aria-labelledby="titre-recentes">
          <div className="mb-12 flex flex-col items-center text-center">
            <h2 id="titre-recentes" className="font-serif text-4xl font-light text-encre md:text-5xl">
              {t.home.recent}
            </h2>
            <div className="mt-6 h-px w-12 bg-ocre" aria-hidden />
            <p className="mt-6 text-lg text-encre/70">{t.home.recentIntro}</p>
          </div>

          <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((p, i) => (
              <li key={p.slug}>
                <Reveal delay={(i % 3) * 0.08}>
                  <Link href={`/galerie/${p.slug}`} className="group block">
                    <div className="relative aspect-[4/5] overflow-hidden bg-sable shadow-[0_1px_2px_rgba(42,36,32,0.08),0_8px_24px_-12px_rgba(42,36,32,0.25)]">
                      <Image
                        src={p.src}
                        alt={`${p.title}, ${p.year}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        placeholder="blur"
                        blurDataURL={p.blurDataURL}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="mt-4 font-serif text-lg text-encre transition-colors group-hover:text-ocre">{p.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-encre/50">{p.year}</p>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>

          <div className="mt-16 text-center">
            <Link
              href="/galerie"
              className="inline-block bg-encre px-8 py-4 text-sm uppercase tracking-[0.2em] text-creme transition-colors hover:bg-ocre"
            >
              {t.home.seeAll}
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
