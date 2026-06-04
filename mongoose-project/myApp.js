/**
 * Point de contrôle MongoDB et Mongoose
 * Ce fichier contient toutes les opérations CRUD avec Mongoose
 */

// Chargement des variables d'environnement
require('dotenv').config();

// Import de Mongoose
const mongoose = require('mongoose');

// ============================================
// 1. CONNEXION À LA BASE DE DONNÉES
// ============================================

// Connexion à MongoDB Atlas en utilisant l'URI stocké dans .env
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Vérification de la connexion
const db = mongoose.connection;
db.on('error', console.error.bind(console, 'Erreur de connexion:'));
db.once('open', function() {
  console.log('Connecté à MongoDB Atlas avec succès!');
});

// ============================================
// 2. CRÉATION DU SCHÉMA ET DU MODÈLE PERSON
// ============================================

// Définition du schéma Person avec les types de base Mongoose
const personSchema = new mongoose.Schema({
  // Champ nom: chaîne de caractères, obligatoire
  name: {
    type: String,
    required: true
  },
  // Champ âge: nombre
  age: {
    type: Number
  },
  // Champ aliments préférés: tableau de chaînes de caractères
  favoriteFoods: {
    type: [String]
  }
});

// Création du modèle Person à partir du schéma
const Person = mongoose.model('Person', personSchema);

// ============================================
// 3. CRÉER ET ENREGISTRER UN ENREGISTREMENT
// ============================================

// Fonction pour créer et sauvegarder une personne
const createAndSavePerson = (done) => {
  // Création d'une instance de document avec le constructeur Person
  const person = new Person({
    name: 'Jean Dupont',
    age: 25,
    favoriteFoods: ['pizza', 'sushi', 'tacos']
  });

  // Sauvegarde du document avec la convention de callback Node.js
  person.save(function(err, data) {
    if (err) return done(err);
    done(null, data);
  });
};

// ============================================
// 4. CRÉER PLUSIEURS ENREGISTREMENTS AVEC MODEL.CREATE()
// ============================================

// Tableau de personnes à créer
const arrayOfPeople = [
  { name: 'Marie', age: 30, favoriteFoods: ['burritos', 'salade'] },
  { name: 'Pierre', age: 22, favoriteFoods: ['hamburger', 'frites'] },
  { name: 'Sophie', age: 28, favoriteFoods: ['pasta', 'burritos'] },
  { name: 'Mary', age: 35, favoriteFoods: ['sushi', 'ramen'] },
  { name: 'Mary', age: 40, favoriteFoods: ['pizza', 'burritos'] }
];

// Fonction pour créer plusieurs personnes
const createManyPeople = (arrayOfPeople, done) => {
  // Utilisation de Model.create() pour créer plusieurs documents
  Person.create(arrayOfPeople, function(err, data) {
    if (err) return done(err);
    done(null, data);
  });
};

// ============================================
// 5. RECHERCHE AVEC MODEL.FIND()
// ============================================

// Fonction pour trouver toutes les personnes avec un prénom donné
const findPeopleByName = (personName, done) => {
  // Utilisation de Model.find() pour rechercher par nom
  Person.find({ name: personName }, function(err, data) {
    if (err) return done(err);
    done(null, data);
  });
};

// ============================================
// 6. RECHERCHE AVEC MODEL.FINDONE()
// ============================================

// Fonction pour trouver une personne ayant un aliment favori spécifique
const findOneByFood = (food, done) => {
  // Utilisation de Model.findOne() pour retourner un seul document
  Person.findOne({ favoriteFoods: food }, function(err, data) {
    if (err) return done(err);
    done(null, data);
  });
};

// ============================================
// 7. RECHERCHE PAR ID AVEC MODEL.FINDBYID()
// ============================================

// Fonction pour trouver une personne par son _id
const findPersonById = (personId, done) => {
  // Utilisation de Model.findById() pour rechercher par identifiant
  Person.findById(personId, function(err, data) {
    if (err) return done(err);
    done(null, data);
  });
};

// ============================================
// 8. MISE À JOUR CLASSIQUE: RECHERCHER, MODIFIER, ENREGISTRER
// ============================================

// Fonction pour ajouter "hamburger" aux aliments favoris d'une personne
const findEditThenSave = (personId, done) => {
  // Recherche de la personne par son ID
  Person.findById(personId, function(err, person) {
    if (err) return done(err);

    // Ajout de "hamburger" à la liste des aliments favoris
    person.favoriteFoods.push('hamburger');

    // Sauvegarde de la personne mise à jour
    person.save(function(err, updatedPerson) {
      if (err) return done(err);
      done(null, updatedPerson);
    });
  });
};

// ============================================
// 9. MISE À JOUR AVEC MODEL.FINDONEANDUPDATE()
// ============================================

// Fonction pour trouver une personne par nom et définir son âge à 20
const findAndUpdate = (personName, done) => {
  // Utilisation de findOneAndUpdate avec l'option { new: true }
  // pour retourner le document mis à jour
  Person.findOneAndUpdate(
    { name: personName },           // Critère de recherche
    { age: 20 },                    // Mise à jour à effectuer
    { new: true },                  // Option pour retourner le document modifié
    function(err, updatedPerson) {
      if (err) return done(err);
      done(null, updatedPerson);
    }
  );
};

// ============================================
// 10. SUPPRESSION AVEC MODEL.FINDBYIDANDREMOVE()
// ============================================

// Fonction pour supprimer une personne par son ID
const removeById = (personId, done) => {
  // Utilisation de findByIdAndRemove() pour supprimer par ID
  Person.findByIdAndRemove(personId, function(err, removedPerson) {
    if (err) return done(err);
    done(null, removedPerson);
  });
};

// ============================================
// 11. SUPPRESSION MULTIPLE AVEC MODEL.REMOVE()
// ============================================

// Fonction pour supprimer toutes les personnes nommées "Mary"
const removeManyPeople = (done) => {
  // Utilisation de Model.remove() avec un critère de recherche
  // Retourne un objet JSON avec le résultat de l'opération
  Person.remove({ name: 'Mary' }, function(err, result) {
    if (err) return done(err);
    done(null, result);
  });
};

// ============================================
// 12. CHAÎNAGE DE REQUÊTES POUR AFFINER LES RÉSULTATS
// ============================================

// Fonction pour rechercher avec chaînage de méthodes
const queryChain = (done) => {
  // Recherche des personnes qui aiment les burritos
  // Tri par nom, limite à 2 résultats, masque l'âge
  Person.find({ favoriteFoods: 'burritos' })  // Recherche
    .sort({ name: 1 })                         // Tri par nom (ascendant)
    .limit(2)                                  // Limite à 2 documents
    .select('-age')                            // Exclut le champ âge
    .exec(function(err, data) {                // Exécution de la requête
      if (err) return done(err);
      done(null, data);
    });
};

// ============================================
// EXPORTATION DES FONCTIONS
// ============================================

module.exports = {
  Person,
  createAndSavePerson,
  createManyPeople,
  findPeopleByName,
  findOneByFood,
  findPersonById,
  findEditThenSave,
  findAndUpdate,
  removeById,
  removeManyPeople,
  queryChain
};

// ============================================
// EXEMPLE D'UTILISATION (pour tester)
// ============================================

// Fonction de callback pour les tests
const done = (err, data) => {
  if (err) {
    console.error('Erreur:', err);
    return;
  }
  console.log('Résultat:', data);
};

// Décommentez les lignes ci-dessous pour tester chaque fonction

// Test 1: Créer et sauvegarder une personne
// createAndSavePerson(done);

// Test 2: Créer plusieurs personnes
// createManyPeople(arrayOfPeople, done);

// Test 3: Trouver par nom
// findPeopleByName('Marie', done);

// Test 4: Trouver par aliment favori
// findOneByFood('burritos', done);

// Test 5: Trouver par ID (remplacez par un vrai ID)
// findPersonById('ID_ICI', done);

// Test 6: Modifier et sauvegarder (remplacez par un vrai ID)
// findEditThenSave('ID_ICI', done);

// Test 7: Trouver et mettre à jour
// findAndUpdate('Marie', done);

// Test 8: Supprimer par ID (remplacez par un vrai ID)
// removeById('ID_ICI', done);

// Test 9: Supprimer plusieurs personnes
// removeManyPeople(done);

// Test 10: Chaînage de requêtes
// queryChain(done);
