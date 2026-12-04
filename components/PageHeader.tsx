/** Titre et texte d'introduction, en haut de chaque page intérieure. */
export function PageHeader({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mx-auto max-w-3xl px-6 pb-12 pt-16 text-center md:pb-16 md:pt-24">
      <h1 className="font-serif text-5xl font-light text-encre md:text-6xl">{title}</h1>
      <div className="mx-auto mt-6 h-px w-12 bg-ocre" aria-hidden />
      {intro && <p className="mt-6 text-lg leading-relaxed text-encre/70">{intro}</p>}
    </div>
  );
}
