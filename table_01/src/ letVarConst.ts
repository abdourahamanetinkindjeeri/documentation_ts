/**
 * Illustre les différences entre let, var et const pour déclarer des variables.
 *
 * @remarks
 * Cela aide à éviter les erreurs liées à la portée des variables et à leur réaffectation accidentelle.
 *
 * @example
 * ```typescript
 * const PI = 3.14;
 * let age = 30;
 * if (true) {
 *   let age = 25;
 *   console.log(age); // 25
 * }
 * console.log(age); // 30
 * ```
 *
 * @summary
 * Pourquoi : Pour déclarer des variables de différentes manières selon leur portée et leur mutabilité.
 * Résout : Évite les erreurs liées à la portée et à la réaffectation.
 * Quand l'utiliser : Utiliser `const` pour les valeurs immuables, `let` pour les valeurs variables, et éviter `var`.
 */
const PI = 3.14;
let ageLetVar = 30;
if (true) {
  let ageLetVar = 25;
  console.log(ageLetVar);
}
console.log(ageLetVar);
