# Point de Contrôle MongoDB et Mongoose

Ce projet contient toutes les opérations CRUD avec MongoDB et Mongoose.

## Installation

1. Installez les dépendances:
```bash
npm install
```

2. Créez un fichier `.env` à la racine du projet:
```bash
cp .env.example .env
```

3. Modifiez le fichier `.env` avec votre URI MongoDB Atlas:
```
MONGO_URI='mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority'
```

## Utilisation

```bash
npm start
```

## Structure du Projet

- `myApp.js` - Fichier principal contenant toutes les opérations CRUD
- `package.json` - Dépendances du projet
- `.env.example` - Exemple de configuration des variables d'environnement
- `.env` - Fichier de configuration (à créer)

## Fonctions Disponibles

| Fonction | Description |
|----------|-------------|
| `createAndSavePerson` | Crée et sauvegarde une personne |
| `createManyPeople` | Crée plusieurs personnes avec Model.create() |
| `findPeopleByName` | Recherche par nom avec Model.find() |
| `findOneByFood` | Recherche par aliment favori avec Model.findOne() |
| `findPersonById` | Recherche par ID avec Model.findById() |
| `findEditThenSave` | Recherche, modifie et sauvegarde |
| `findAndUpdate` | Mise à jour avec Model.findOneAndUpdate() |
| `removeById` | Suppression par ID avec Model.findByIdAndRemove() |
| `removeManyPeople` | Suppression multiple avec Model.remove() |
| `queryChain` | Chaînage de requêtes (find, sort, limit, select) |

## Schéma Person

```javascript
{
  name: String (obligatoire),
  age: Number,
  favoriteFoods: [String]
}
```
