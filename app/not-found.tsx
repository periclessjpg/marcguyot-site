import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { getDictionary } from "@/lib/i18n";

export default function NotFound() {
  const t = getDictionary();
  return (
    <div className="pb-16 text-center">
      <PageHeader title={t.notFound.title} intro={t.notFound.text} />
      <Link
        href="/"
        className="inline-block border border-encre/25 px-8 py-4 text-sm uppercase tracking-[0.2em] transition-colors hover:border-ocre hover:text-ocre"
      >
        {t.notFound.back}
      </Link>
    </div>
  );
}
