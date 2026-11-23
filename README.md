# Connectéo

Site React, TypeScript et Vite pour explorer les lieux et services à Madagascar.

## Développement

```sh
npm install
npm run dev
```

La configuration des services utilise les variables `VITE_*` de l'environnement local. Voir [README_back.md](README_back.md) pour les services backend.

## Vérification et production

```sh
npm run lint
npm run build
```

`dist/` est un résultat de compilation ignoré par Git. Vite le recrée pour le déploiement ; ses fichiers ne sont jamais utilisés comme sources du site.

## Images et présentation

Les 16 images officielles sont conservées uniquement dans `public/images/`, sans sous-dossiers ni copies dans `src/`. Elles sont servies par les chemins `/images/…`. Le filtre de `src/assets.ts` limite aussi les photos affichées par l'assistant à ce référentiel.

Les couleurs, tailles de texte et marges communes se trouvent dans `src/index.css`. Le bleu des boutons est `#142b4a`. Le bouton du header permet de choisir le mode clair ou sombre ; ce choix est mémorisé localement. Sur la carte, l'assistant apparaît dans une fenêtre à gauche, avec un bouton pour la réduire.

La barre au-dessus de l'assistant permet de rechercher directement un lieu à Madagascar avec Nominatim, puis de centrer la carte sur le résultat choisi. Elle fonctionne indépendamment de la conversation et reste disponible lorsque l'assistant est réduit.
