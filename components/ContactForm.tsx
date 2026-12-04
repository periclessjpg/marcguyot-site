"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Dictionary } from "@/lib/i18n";

type Labels = Dictionary["contact"]["form"];
type Status = "idle" | "sending" | "success" | "error";

/**
 * Clé publique Web3Forms (service gratuit qui transmet les messages par e-mail).
 * Elle n'est écrite dans aucun fichier du dépôt : elle vient d'une variable
 * d'environnement (.env.local en local, réglages du projet sur Vercel).
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const field =
  "mt-2 block w-full border-0 border-b border-encre/20 bg-transparent px-0 py-3 text-lg text-encre placeholder:text-encre/30 focus:border-ocre focus:outline-none focus:ring-0";
const label = "text-xs uppercase tracking-[0.2em] text-encre/60";

export function ContactForm({ labels, references }: { labels: Labels; references: string[] }) {
  // Si l'on vient de la page d'un tableau : /contact?tableau=Titre (2025)
  const initialReference = useSearchParams().get("tableau") ?? "";
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          access_key: ACCESS_KEY,
          subject: data.reference ? `${labels.subject} : ${data.reference}` : labels.subject,
          from_name: "Site marcguyot.net",
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (!ACCESS_KEY) {
    return <p className="border-l-2 border-ocre bg-sable/60 p-6 text-encre/80">{labels.notConfigured}</p>;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-10">
      <div className="grid gap-10 md:grid-cols-2">
        <label className="block">
          <span className={label}>{labels.name}</span>
          <input name="name" required autoComplete="name" maxLength={100} className={field} />
        </label>
        <label className="block">
          <span className={label}>{labels.email}</span>
          <input name="email" type="email" required autoComplete="email" maxLength={200} className={field} />
        </label>
      </div>

      <label className="block">
        <span className={label}>{labels.reference}</span>
        <input
          name="reference"
          list="liste-tableaux"
          defaultValue={initialReference}
          placeholder={labels.referenceHint}
          maxLength={200}
          className={field}
        />
        <datalist id="liste-tableaux">
          {references.map((r) => (
            <option key={r} value={r} />
          ))}
        </datalist>
      </label>

      <label className="block">
        <span className={label}>{labels.message}</span>
        <textarea name="message" required rows={6} maxLength={5000} className={`${field} resize-y`} />
      </label>

      {/* Piège anti-robots : champ invisible que seuls les robots remplissent */}
      <input type="checkbox" name="botcheck" className="hidden" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-encre/50">
          <Link href="/mentions-legales#donnees" className="underline decoration-encre/20 underline-offset-4 hover:text-ocre">
            {labels.privacy}
          </Link>
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="shrink-0 bg-encre px-8 py-4 text-sm uppercase tracking-[0.2em] text-creme transition-colors hover:bg-ocre disabled:cursor-wait disabled:opacity-60"
        >
          {status === "sending" ? labels.sending : labels.send}
        </button>
      </div>

      <AnimatePresence>
        {(status === "success" || status === "error") && (
          <motion.p
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`border-l-2 p-5 ${status === "success" ? "border-etang bg-etang/10" : "border-ocre bg-ocre/10"}`}
          >
            {status === "success" ? labels.success : labels.error}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  );
}
