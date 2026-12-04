import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { SocialLinks } from "@/components/SocialLinks";
import { getDictionary } from "@/lib/i18n";
import { getPaintings } from "@/lib/paintings";

const t = getDictionary();

export const metadata: Metadata = {
  title: t.artist.title,
  description: t.artist.bio[0],
};

export default async function ArtistPage() {
  // Le tableau le plus récent illustre la page : il change tout seul quand on en ajoute un.
  const [featured] = await getPaintings();

  return (
    <>
      <PageHeader title={t.artist.title} intro={t.artist.intro} />

      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-[5fr_6fr] md:gap-20 md:px-10">
        {featured && (
          <Reveal className="md:sticky md:top-32 md:self-start">
            <Link href={`/galerie/${featured.slug}`} className="group block">
              <Image
                src={featured.src}
                alt={`${featured.title}, ${featured.year}`}
                width={featured.width}
                height={featured.height}
                sizes="(max-width: 768px) 100vw, 40vw"
                placeholder="blur"
                blurDataURL={featured.blurDataURL}
                className="h-auto w-full shadow-[0_2px_4px_rgba(42,36,32,0.08),0_24px_48px_-24px_rgba(42,36,32,0.35)]"
              />
              <p className="mt-4 text-xs uppercase tracking-[0.2em] text-encre/50">
                {t.artist.featured} · <span className="normal-case tracking-normal font-serif text-base text-encre/80 group-hover:text-ocre">{featured.title}</span>, {featured.year}
              </p>
            </Link>
          </Reveal>
        )}

        <div className="text-lg leading-relaxed text-encre/80">
          {t.artist.bio.map((p) => (
            <p key={p.slice(0, 20)} className="mb-6">
              {p}
            </p>
          ))}

          <blockquote className="my-12 border-l-2 border-ocre pl-6 font-serif text-2xl italic leading-snug text-encre md:text-3xl">
            « {t.artist.quote} »
          </blockquote>

          {t.artist.bio2.map((p) => (
            <p key={p.slice(0, 20)} className="mb-6">
              {p}
            </p>
          ))}

          <Image
            src="/signature.webp"
            alt="Signature de Marc Guyot"
            width={600}
            height={327}
            className="mt-10 h-auto w-44 opacity-85"
          />

          <section className="mt-16 border-t border-encre/10 pt-12">
            <h2 className="font-serif text-3xl font-light text-encre">{t.artist.artboxy.title}</h2>
            <p className="mt-4">{t.artist.artboxy.text}</p>
            <a
              href="https://www.artboxy.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm uppercase tracking-[0.18em] text-ocre underline-offset-4 hover:underline"
            >
              {t.artist.artboxy.link} →
            </a>
          </section>

          <section className="mt-16 border-t border-encre/10 pt-12">
            <h2 className="font-serif text-3xl font-light text-encre">{t.artist.follow}</h2>
            <SocialLinks className="mt-6" />
          </section>

          <Link
            href="/galerie"
            className="mt-16 inline-block bg-encre px-8 py-4 text-sm uppercase tracking-[0.2em] text-creme transition-colors hover:bg-ocre"
          >
            {t.artist.seeGallery}
          </Link>
        </div>
      </div>
    </>
  );
}
