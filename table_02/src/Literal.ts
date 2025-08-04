/**
 * Utilisation des types littéraux pour définir des valeurs exactes.
 *
 * @remarks
 * Les types littéraux permettent de définir des types qui ont une valeur exacte.
 *
 *
 * @summary
 * Pourquoi : Pour définir des types avec des valeurs exactes.
 * Résout : Permet de restreindre les valeurs possibles d'un type.
 * Quand l'utiliser : Lorsqu'une variable doit avoir une valeur spécifique parmi un ensemble de valeurs possibles.
 */
type Direction = "gauche" | "droite";

function bouger(direction: Direction) {
  console.log(`Se déplacer vers la ${direction}`);
}

bouger("gauche");
