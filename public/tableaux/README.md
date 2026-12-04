# Les tableaux du site

Toutes les images de ce dossier apparaissent automatiquement dans la galerie du site.

## Nommer les images

Chaque image doit être nommée ainsi : **année, espace, tiret, espace, titre**.

```
2025 - Chevaux en Camargue.jpg
2024 - Feria de Nîmes.jpg
```

- L'année doit comporter 4 chiffres.
- Les accents, les espaces et les apostrophes sont autorisés dans le titre.
- Formats acceptés : `.jpg`, `.jpeg`, `.png`, `.webp`.
- Les tableaux sont classés du plus récent au plus ancien, puis par ordre alphabétique pour une même année.
- Une image dont le nom ne respecte pas ce format n'apparaît pas sur le site.

## Ajouter un tableau depuis GitHub (sans rien installer)

1. Sur cette page, cliquez sur **Add file**, puis sur **Upload files**.
2. Glissez vos images dans la fenêtre, ou cliquez sur **choose your files**.
3. En bas de la page, cliquez sur le bouton vert **Commit changes**.
4. Le site se met à jour tout seul en 1 à 2 minutes.

## Indiquer le format (dimensions) d'un tableau

La technique et les formats sont écrits dans le fichier **`content/tableaux.json`** (à la racine du dépôt, dossier `content`).

1. Ouvrez ce fichier sur GitHub, puis cliquez sur le crayon ✏️ (« Edit this file »).
2. Ajoutez une ligne pour le nouveau tableau, avec **exactement** le même nom que l'image, sur ce modèle :

   ```json
   "2026 - Chevaux en Camargue.jpg": { "format": "73 × 60 cm" },
   ```

   Attention aux guillemets et à la virgule en fin de ligne (sauf pour la dernière ligne de la liste).
3. Cliquez sur **Commit changes**.

- « Acrylique sur toile » s'affiche pour tous les tableaux. Pour une autre technique sur un tableau précis :
  `"2026 - Titre.jpg": { "format": "73 × 60 cm", "technique": "Huile sur toile" },`
- Sans ligne pour un tableau, seule la technique s'affiche (pas de format).

## Modifier ou retirer un tableau

- **Renommer** : retirez l'image (voir ci-dessous), puis ajoutez-la de nouveau avec le bon nom.
- **Retirer** : cliquez sur l'image, puis sur les **…** en haut à droite → **Delete file**, puis **Commit changes**.

## Conseils pour les photos

- Photographiez le tableau de face, à la lumière du jour, sans reflet.
- Recadrez la photo pour ne garder que la toile.
- Taille idéale : 2 000 à 3 000 pixels sur le plus grand côté. GitHub refuse les fichiers de plus de 25 Mo.
