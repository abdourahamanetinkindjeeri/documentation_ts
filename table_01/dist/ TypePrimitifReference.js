"use strict";
/**
 * Illustre la différence entre les types primitifs et les types de référence.
 *
 * @remarks
 * Comprendre cette différence est crucial pour manipuler correctement les données et éviter
 * les mutations inattendues.
 *
 * @example
 * ```typescript
 * let nombre = 10;
 * let objet = { valeur: 10 };
 *
 * let nouveauNombre = nombre;
 * let nouvelObjet = objet;
 *
 * nouveauNombre = 20;
 * nouvelObjet.valeur = 20;
 *
 * console.log(nombre); // 10
 * console.log(objet.valeur); // 20
 * ```
 *
 * @summary
 * Pourquoi : Pour comprendre comment les données sont passées et modifiées.
 * Résout : Évite les effets de bord indésirables.
 * Quand l'utiliser : Lors de la manipulation d'objets et de variables.
 */
let nombre = 10;
let objet = { valeur: 10 };
nombre = 20;
objet.valeur = 20;
console.log(nombre);
console.log(objet.valeur);
