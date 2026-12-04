# Site vitrine de Marc Guyot, peintre

@AGENTS.md

## Règles de travail (à respecter tout le long)

- L'utilisateur est débutant en développement web : expliquer simplement, **en français**, ce que fait chaque commande et chaque outil.
- Avancer étape par étape. À la fin de chaque étape, expliquer comment vérifier que ça marche, puis attendre sa confirmation avant de passer à la suivante.
- Ne jamais supprimer ni écraser un fichier sans demander d'abord.
- Aucun commit ni push sans son accord.
- Ne jamais mettre de mot de passe, de clé ou de secret dans les fichiers (utiliser des variables d'environnement si besoin).
- Ne toucher à aucun autre dossier que celui-ci. En particulier, le portfolio `..\pericless-portfolio` ne doit jamais être modifié.
- Privilégier les solutions modernes et professionnelles.

## Contexte

- **Marc Guyot** : peintre né en 1957 à Nîmes, vit et travaille à Marsillargues, en Camargue. Il peint des paysages de Camargue, des chevaux, des taureaux et l'ambiance festive du Sud, dans un style entre impressionnisme et abstraction.
- **Site actuel** : https://marcguyot.net (WordPress, hébergé chez IONOS). Il doit rester en ligne jusqu'à ce que le nouveau site soit terminé. Il contient 86 tableaux (titre et année, de 2021 à 2026), une biographie, des actualités, un formulaire de contact (nom, e-mail, référence du tableau, message), des liens Facebook et Instagram, et une version anglaise.
- C'est un site **vitrine**, sans vente en ligne.
- Dépôt GitHub **public** : https://github.com/periclessjpg/marcguyot-site (branche `main`). Il est public pour que le grand-père puisse aussi modifier le site depuis son propre compte GitHub.

## Objectif technique

- **Stack** : Next.js (dossier `app/`, sans `src/`), React, TypeScript, Tailwind CSS, Motion pour des animations sobres et fluides, `next/image` pour des images optimisées.
- Next.js est en version 16 : lire la documentation dans `node_modules/next/dist/docs/` avant d'écrire du code (voir `AGENTS.md`).
- **Hébergement** : Vercel (offre gratuite), dans un projet séparé du portfolio, avec déploiement automatique à chaque push sur `main`.
- **Nom de domaine** : marcguyot.net reste chez IONOS. À la toute fin, on modifiera seulement les DNS pour pointer vers Vercel, **sans jamais toucher aux enregistrements e-mail (MX)**.
- **Ajout des tableaux sans code** : on dépose des images dans `public/tableaux/`, nommées `AAAA - Titre.jpg` (par exemple `2025 - Chevaux en Camargue.jpg`). Le site lit ce dossier automatiquement, en déduit le titre et l'année, et trie du plus récent au plus ancien. Le grand-père doit pouvoir ajouter des photos depuis github.com (Add file → Upload files) sans rien installer.

## Design

- Ambiance chaleureuse et lumineuse, dans l'esprit Camargue : fond clair ou crème, typographie élégante, tableaux mis en valeur comme dans une galerie, beaucoup d'espace.
- Pages : Accueil, Galerie (grille, puis affichage d'un tableau en grand au clic avec navigation entre les tableaux), L'artiste (biographie), Contact, Mentions légales.
- Responsive : le site doit être parfait sur téléphone.
- En français d'abord, mais structuré pour pouvoir ajouter l'anglais plus tard.
- Bon référencement : titres, descriptions et images de partage pour les réseaux sociaux (Open Graph).

## Plan

1. ✅ Réparer la liaison GitHub. Le projet avait été créé par erreur dans `pericless-portfolio\marcguyot-site` ; il a été recopié ici et poussé.
2. ✅ Créer ce fichier `CLAUDE.md`.
3. ✅ Créer la structure des pages et la navigation (textes dans `lib/i18n/fr.ts`, réglages dans `lib/site.ts`).
4. ✅ Mettre en place le dossier `public/tableaux/` et la galerie (`lib/paintings.ts`, une page par tableau dans `app/galerie/[slug]`).
5. ✅ Récupérer les 86 tableaux du site actuel (originaux), renommés au format `AAAA - Titre.ext`.
6. ✅ Rédiger les pages L'artiste, Contact (Web3Forms) et Mentions légales. Accueil plein écran + éditeur `/admin/accueil`.
7. ✅ Projet Vercel `marcguyot-site` créé et déployé (séparé du portfolio).
8. Faire pointer marcguyot.net vers Vercel chez IONOS, sans toucher aux e-mails. Redirections des anciennes adresses WordPress dans `next.config.ts` et `content/redirections-tableaux.json` ; `sitemap.xml` et `robots.txt` en place.

## DNS de marcguyot.net (IONOS) : à ne jamais modifier

- `MX` mx00.ionos.fr / mx01.ionos.fr, `TXT` « v=spf1 include:_spf-eu.ionos.com ~all », `CNAME` autodiscover et _dmarc : e-mails.
- `TXT` google-site-verification et pinterest-site-verification : vérifications de propriété.

## Tableaux du grand écran d'accueil

- Choix enregistré dans `content/accueil.json` (noms de fichiers, dans l'ordre ; liste vide = 5 paysages les plus récents, voir `lib/hero.ts`).
- Éditeur visuel (clic, glisser-déposer, réordonner) sur `/admin/accueil`, avec l'API `app/api/accueil/route.ts`.
- **Uniquement en développement** (`npm run dev`) : en production, la page et l'API répondent 404. Ne jamais retirer cette protection.

## Formulaire de contact (Web3Forms)

- Envoi depuis le navigateur vers `https://api.web3forms.com/submit` (offre gratuite : 250 messages/mois, anti-spam par champ caché `botcheck`).
- La clé est lue dans la variable d'environnement `NEXT_PUBLIC_WEB3FORMS_KEY` : dans `.env.local` en local (ignoré par Git) et dans les réglages du projet Vercel. Ne jamais l'écrire dans un fichier du dépôt.
- Sans clé, le formulaire affiche un message invitant à passer par Facebook ou Instagram.

## Commandes utiles

- `npm run dev` : lance le site en local sur http://localhost:3000 (arrêt avec `Ctrl + C`).
- `npm run build` : construit le site comme le fera Vercel (permet de repérer les erreurs).
- `npm run lint` : vérifie la qualité du code.
