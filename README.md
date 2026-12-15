# TERMINAL INTERFACE STUDIO

Site vitrine du studio indépendant de jeu vidéo Terminal Interface Studio.
Direction artistique : dark, minimaliste, premium (*less, but better*).
Site bilingue français / anglais, sans dépendance et sans build (HTML, CSS et JavaScript natifs).

- Bascule de langue dans le header (`FR` / `EN`), URL partageable (`?lang=en`), choix mémorisé.
- Illustrations vectorielles SVG originales (léger scintillement animé).
- Hébergement cible : GitHub Pages.

## Structure

```
├── index.html                        # Accueil (hero, projets, studio, contact)
├── projets/
│   ├── galaxy-siege-renewed.html     # Page projet PRJ-01
│   └── solarmax-renewed.html         # Page projet PRJ-02
├── confidentialite.html              # Politique de confidentialité (RGPD, Google Play)
├── suppression-donnees.html          # Suppression des données (URL Play Console)
├── mentions-legales.html             # Mentions légales
├── conditions-generales.html         # Conditions générales d'utilisation
├── docs/                             # Préparation Play Store
│   ├── store-listing.md              # Textes de fiche store FR/EN
│   └── in-app-disclosure.md          # Divulgation in-app, consentement, règles pubs
├── 404.html                          # Page d'erreur (servie par GitHub Pages)
├── robots.txt                        # Directives crawlers
├── sitemap.xml                       # Plan du site (avec hreflang)
└── assets/
    ├── css/style.css                 # Design system (tokens, composants, responsive)
    ├── js/main.js                    # Interactions : langue, header, menu, reveals
    └── img/                          # Illustrations SVG générées à la main
```

## Aperçu local

Ouvrir `index.html` dans un navigateur, ou servir le dossier :

```bash
npx serve .          # ou : python -m http.server 8000
```

## Bilinguisme

Chaque page embarque les deux versions de tous les textes (« class="lang-fr" » / « class="lang-en" »).
Un script dans le `<head>` choisit la langue selon `?lang=`, puis le stockage local, puis la langue du navigateur (français par défaut).
Les deux versions sont donc présentes dans le HTML servi : aucune dépendance JavaScript pour le rendu de base.

## Mise en ligne sur GitHub Pages

Le dépôt est poussé et GitHub Pages est déjà activé. Pour repartir de zéro :

```bash
git init
git add .
git commit -m "Site vitrine Terminal Interface Studio"
gh repo create terminal-interface-studio --public --source=. --push
gh api -X POST repos/{owner}/terminal-interface-studio/pages \
  -f "source[branch]=main" -f "source[path]=/"
```

Site en ligne : https://valoux-sec.github.io/terminal-interface-studio/

## À personnaliser avant mise en ligne

| Élément | Fichier | Remarque |
|---|---|---|
| Adresse et SIRET | `mentions-legales.html` | Champs marqués « à compléter » / « to be completed » |
| E-mail de contact | toutes les pages | `contact@terminal-interface.studio` est un placeholder |
| Image de partage (OG) | `<head>` | Remplacer `assets/img/*.svg` par un PNG 1200×630 |

## Conformité Google Play

| Champ Play Console | Valeur |
|---|---|
| Politique de confidentialité | `.../confidentialite.html` |
| Suppression des données | `.../suppression-donnees.html` |
| Déclaration des annonces | oui (AdMob / Unity Ads) |
| Textes de fiche (FR + EN) | `docs/store-listing.md` |
| Divulgation et consentement in-app | `docs/in-app-disclosure.md` |

Le formulaire « Data safety » doit rester cohérent avec la politique de confidentialité.

## Notes de conception

- Palette : fond `#090909`, cartes `#151515`, bordures `#252525`, accent `#B5FF6D` (usage parcimonieux).
- Typographies : Space Grotesk (titres), Inter (textes), IBM Plex Mono (identifiants, statuts).
- Animations légères uniquement, désactivées via `prefers-reduced-motion`.