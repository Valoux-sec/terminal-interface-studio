# TERMINAL INTERFACE STUDIO

Site vitrine du studio indépendant de jeu vidéo Terminal Interface Studio.
Direction artistique : dark, minimaliste, premium — *Less, but better.*

- **Aucune dépendance, aucun build** : HTML, CSS et JavaScript natifs.
- **Iconographie** : illustrations vectorielles SVG originales (léger scintillement animé).
- **Hébergement cible** : GitHub Pages.

## Structure

```
├── index.html                        # Accueil (hero, projets, studio, contact)
├── projets/
│   ├── galaxy-siege-renewed.html     # Page projet — PRJ-01
│   └── solarmax-renewed.html         # Page projet — PRJ-02
├── confidentialite.html              # Politique de confidentialité (RGPD)
├── mentions-legales.html             # Mentions légales
├── conditions-generales.html         # Conditions générales d'utilisation (CGU)
├── 404.html                          # Page d'erreur (servie par GitHub Pages)
└── assets/
    ├── css/style.css                 # Design system complet (tokens, composants, responsive)
    ├── js/main.js                    # Interactions légères (header, menu, reveals, scrollspy)
    └── img/                          # Illustrations SVG générées à la main
```

## Aperçu local

Ouvrir `index.html` dans un navigateur, ou servir le dossier :

```bash
npx serve .          # ou : python -m http.server 8000
```

## Mise en ligne sur GitHub Pages

Le dépôt est prêt à être poussé. Depuis la racine du projet :

```bash
git init
git add .
git commit -m "Site vitrine Terminal Interface Studio"
gh repo create terminal-interface-studio --public --source=. --push
gh api -X POST repos/{owner}/terminal-interface-studio/pages \
  -f "source[branch]=main" -f "source[path]=/"
```

Le site est alors disponible à l'adresse :
`https://<utilisateur>.github.io/terminal-interface-studio/`

## À personnaliser avant mise en ligne

| Élément | Fichier | Remarque |
|---|---|---|
| Adresse et SIRET | `mentions-legales.html` | Champs marqués « à compléter » |
| E-mail de contact | toutes les pages | `contact@terminal-interface.studio` est un placeholder |
| Image de partage (OG) | `<head>` | Remplacer `assets/img/*.svg` par un PNG 1200×630 |

## Notes de conception

- Palette : fond `#090909` / cartes `#151515` / bordures `#252525` / accent `#B5FF6D` (usage parcimonieux).
- Typographies : Space Grotesk (titres), Inter (textes), IBM Plex Mono (identifiants, statuts).
- Animations légères uniquement, désactivées via `prefers-reduced-motion`.