/**
 * Utilisation des fonctions génériques pour créer des fonctions réutilisables.
 *
 * @remarks
 * Les fonctions génériques permettent de créer des fonctions qui fonctionnent avec différents types.
 *
 *
 *
 * @summary
 * Pourquoi : Pour créer des fonctions flexibles et réutilisables.
 * Résout : Permet de travailler avec différents types de manière sécurisée.
 * Quand l'utiliser : Lorsqu'une fonction doit fonctionner avec différents types de données.
 */

function identite<T>(arg: T): T {
  return arg;
}

const outputGenerique = identite<string>("maChaine");
console.log(outputGenerique);

const maintenantGenerique = identite<Date>(new Date());
console.log(maintenantGenerique.toISOString()); // une date ISO

const maFonctionGenerique = identite<() => string>(() => "Salut !");
console.log(maFonctionGenerique());
