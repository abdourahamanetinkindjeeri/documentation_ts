/**
 * Définition d'attributs et de méthodes optionnels dans les interfaces.
 *
 * @remarks
 * Les attributs et méthodes optionnels permettent de définir des membres qui ne sont pas obligatoires.
 *
 *
 * @summary
 * Pourquoi : Pour définir des membres optionnels dans les interfaces.
 * Résout : Permet une conception flexible des interfaces.
 * Quand l'utiliser : Lorsqu'un membre d'une interface n'est pas toujours nécessaire.
 */
interface Adresse {
  rue: string;
  ville?: string;
  codePostal?: string;
}

const adresse1: Adresse = { rue: "Rue 123" };
const adresse2: Adresse = {
  rue: "Rue 456",
  ville: "Dakar",
  codePostal: "10000",
};

console.log(adresse1);
console.log(adresse2);
