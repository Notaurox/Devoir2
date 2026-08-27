# Convertisseur d’unités

Application web avec un frontend React/Material UI et une API Node.js/Express. Elle permet de convertir :

- les pieds en mètres (et inversement) ;
- les kilomètres en miles (et inversement) ;
- les litres en gallons américains (et inversement).

## Structure

```text
backend/   API Express et logique de conversion
frontend/  Application React créée avec Vite
```

## Démarrage rapide

Prérequis : Node.js 20 ou une version plus récente.

À la racine du projet :

```bash
npm install
npm run dev
```

Ouvrez ensuite <http://localhost:5173>. L’API est accessible sur <http://localhost:3001>.

## Commandes utiles

```bash
npm run dev:backend   # backend seulement
npm run dev:frontend  # frontend seulement
npm test              # tests de conversion
npm run build         # version de production du frontend
```

`npm start` démarre uniquement l’API sans le mode de surveillance. Pour prévisualiser le frontend compilé, exécutez `npm run preview --workspace frontend` après `npm run build`.

## API

`POST /api/convert`

Exemple de corps JSON :

```json
{
  "category": "length",
  "from": "ft",
  "to": "m",
  "value": 10
}
```
