import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { site } from "@/lib/site";

export default function HomePage() {
  const t = getDictionary();

  return (
    <section className="mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center md:py-36">
      <p className="text-xs uppercase tracking-[0.35em] text-ocre">{t.site.tagline}</p>
      <h1 className="mt-6 font-serif text-6xl font-light leading-none text-encre md:text-8xl">
        {site.name}
      </h1>
      <div className="mt-8 h-px w-16 bg-ocre" aria-hidden />
      <p className="mt-8 max-w-2xl text-lg leading-relaxed text-encre/70 md:text-xl">
        {t.home.intro}
      </p>
      <div className="mt-12 flex flex-col gap-4 sm:flex-row">
        <Link
          href="/galerie"
          className="bg-encre px-8 py-4 text-sm uppercase tracking-[0.2em] text-creme transition-colors hover:bg-ocre"
        >
          {t.home.cta}
        </Link>
        <Link
          href="/artiste"
          className="border border-encre/25 px-8 py-4 text-sm uppercase tracking-[0.2em] text-encre transition-colors hover:border-ocre hover:text-ocre"
        >
          {t.home.secondaryCta}
        </Link>
      </div>
    </section>
  );
}
