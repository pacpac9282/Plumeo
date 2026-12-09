# Pluméo

Première version du prototype web de Pluméo, une application ludique pour progresser en français.

## Fichiers
- `index.html` : structure des écrans
- `style.css` : design responsive et animations
- `script.js` : navigation, exercices, corrections et sauvegarde locale
- `manifest.webmanifest` : paramètres de base pour une installation PWA

## Tester en local
Ouvrir `index.html` dans un navigateur moderne.

## Publier avec GitHub Pages
1. Créer un dépôt GitHub.
2. Ajouter les quatre fichiers à la racine du dépôt.
3. Dans **Settings → Pages**, choisir **Deploy from a branch**.
4. Choisir la branche `main` et le dossier `/ (root)`, puis enregistrer.
5. Ouvrir l'adresse GitHub Pages fournie.

## Notes
- La progression est sauvegardée dans le stockage local du navigateur (`localStorage`).
- Les données restent sur l'appareil et ne sont pas synchronisées entre appareils.
- Les notifications ne sont pas encore intégrées.
- Cette V1 est un prototype : seule la première leçon d'orthographe est jouable. Les autres leçons sont affichées comme contenu à venir.
