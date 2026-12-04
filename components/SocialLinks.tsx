import { site } from "@/lib/site";

const icons = {
  Facebook: (
    <path d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v9h4v-9h3l.5-4h-3.5V8.8c0-.5.3-.8.5-.8Z" />
  ),
  Instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.2" cy="6.8" r="1.1" />
    </>
  ),
};

/** Liens Facebook et Instagram, avec icône. */
export function SocialLinks({ className = "" }: { className?: string }) {
  const links = [
    { label: "Facebook" as const, href: site.social.facebook },
    { label: "Instagram" as const, href: site.social.instagram },
  ].filter((l) => l.href);

  return (
    <ul className={`flex flex-wrap gap-6 ${className}`}>
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 text-encre/75 transition-colors hover:text-ocre"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
              {icons[l.label]}
            </svg>
            <span className="text-sm uppercase tracking-[0.18em]">{l.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
