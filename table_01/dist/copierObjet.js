"use strict";
/**
 * Crée des copies d'objets pour éviter de modifier les originaux.
 *
 * @remarks
 * Cela permet de manipuler des copies d'objets sans affecter les données originales, évitant ainsi les effets de bord.
 *
 *
 * @summary
 * Pourquoi : Pour travailler avec des copies de données.
 * Résout : Évite les modifications accidentelles des données originales.
 * Quand l'utiliser : Lorsque nous devons manipuler des copies de données.
 */
const original = { a: 1, b: 2 };
const copie = Object.assign({}, original);
