# Polyglotte

Application d’apprentissage des langues (anglais de A1 à C2, corse de A1 à B1, chinois A1) : grammaire, vocabulaire thématique, lecture, écoute, écriture et oral, avec répétition espacée.

Elle fonctionne dans le navigateur, hors ligne, et s’installe comme une application.

## Installer l’application

**iPhone / iPad** : ouvrir le site dans Safari → bouton Partager → « Sur l’écran d’accueil ».

**Mac** (macOS Sonoma ou plus récent) : ouvrir le site dans Safari → menu Fichier → « Ajouter au Dock ».

La progression est enregistrée sur chaque appareil.

## Mettre en ligne (GitHub Pages)

Settings → Pages → Source : « Deploy from a branch » → branche `main`, dossier `/ (root)`.

## Contenu

- `index.html` : l’application
- `packs/en.json` : le cours d’anglais (240 unités)
- `packs/co.json` : le cours de corse (120 unités, corse du nord, formes du sud signalées)
- `packs/zh.json` : le cours de chinois (40 unités, caractères simplifiés, pinyin, forme traditionnelle)
- `packs/zh-traits.json` : tracé des caractères
- `sw.js` : fonctionnement hors ligne
- `manifest.webmanifest`, `icons/` : installation comme application

## Crédits

- Tracé des caractères : [Hanzi Writer](https://github.com/chanind/hanzi-writer) (licence MIT) et données Make Me a Hanzi (Arphic Public License, voir `LICENCE-ARPHIC.txt`).
- Corse : grammaire et usages vérifiés sur les ouvrages de Canopé de Corse (Puntelli di gramatica, U Cunghjugarellu, La syntaxe du corse, À via di a lingua, In punta di lingua).
