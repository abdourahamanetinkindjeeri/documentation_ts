/**
 * Utilisation des interfaces pour définir des types de fonctions.
 *
 * @remarks
 * Les interfaces peuvent être utilisées pour définir la structure des fonctions.
 *
 * @summary
 * Pourquoi : Pour définir des contrats pour les fonctions.
 * Résout : Permet une conception modulaire et extensible des fonctions.
 * Quand l'utiliser : Lorsqu'une fonction doit respecter un contrat spécifique.
 */

interface Rechercher {
  (source: string, sousChaine: string): boolean;
}

const maRecherche: Rechercher = function (source: string, sousChaine: string) {
  return source.search(sousChaine) !== -1;
};

console.log(maRecherche("Bonjour le monde", "monde"));
