# Petits pas

Une petite appli pour écrire des histoires courtes et s'entraîner à leur trouver une fin.
Tu choisis une longueur (50, 100, 200, 500, 1000 mots ou autre), et un lapin avance d'un bond à chaque mot
vers une porte. Quand il l'atteint, c'est la fin de ton histoire.

Elle fonctionne hors ligne, s'installe sur l'écran d'accueil d'un téléphone et garde tes textes dans le navigateur.

## Contenu du dossier

- `index.html` : toute l'appli
- `manifest.webmanifest` : le nom, l'icône et les couleurs utilisés à l'installation
- `sw.js` : le petit script qui la fait marcher hors ligne
- les fichiers `.png` : les icônes du lapin
- `fonts.css` et les fichiers `.woff2` : les polices, incluses pour fonctionner sans internet

## Mettre en ligne sur GitHub Pages

1. Sur github.com, crée un dépôt public nommé `petits-pas`.
2. Dépose tout le contenu de ce dossier à la racine du dépôt (bouton « Add file » puis « Upload files »).
3. Va dans *Settings* puis *Pages*. Dans *Source*, choisis la branche `main` et le dossier `/ (root)`, puis enregistre.
4. Après une minute, l'appli est en ligne à l'adresse `https://<ton-identifiant>.github.io/petits-pas/`.

## L'installer sur ton téléphone

Ouvre l'adresse dans Brave ou Chrome, puis menu ⋮ et « Installer l'application » (ou « Ajouter à l'écran d'accueil »).
Elle s'ouvre ensuite en plein écran, avec son icône et son nom.

## Transférer tes textes depuis la version claude.ai

1. Dans l'ancienne version, sur l'accueil, touche « sauvegarde » puis « copier ».
2. Dans la nouvelle version, sur l'accueil, touche « sauvegarde », colle le texte dans le cadre, puis touche « importer le texte collé ».

Pense à faire de temps en temps une sauvegarde (« télécharger le fichier »). Vider les données du navigateur efface les textes.

## Mettre à jour l'appli

Après chaque modification, change `VERSION` dans `sw.js` (par exemple `petits-pas-v2`). Les téléphones récupèrent alors la nouvelle version.

## Crédits

- Lapin : « Tiny Rabbit Spirit » par IndigoFenix, sur OpenGameArt (licence CC0), recoloré en verts.
- Polices : Instrument Serif, Newsreader et JetBrains Mono (licence SIL Open Font License), via Fontsource.
- Titres : Rascal par Marianfudge (tommy cary, 1997, Dafont, 100 % gratuite), avec des accents français ajoutés pour l'appli.
