"use strict";
/**
 * Utilise l'opérateur de décomposition pour combiner ou copier des objets et des tableaux.
 *
 * @remarks
 * Le spread operator permet de manipuler des collections de données de manière lisible et concise,
 * évitant ainsi des boucles ou des méthodes complexes.
 *
 * @summary
 * Pourquoi : Pour manipuler des collections de données de manière concise.
 * Résout : Simplifie la combinaison et la copie des collections.
 * Quand l'utiliser : Pour combiner des objets ou des tableaux, ou créer des copies superficielles.
 */
const fruits = ["pommes", "bananes"];
const legumes = ["carottes", "brocolis"];
const listeComplete = [...fruits, ...legumes];
console.log(`Voici la liste complete de fruits ${listeComplete}`);
