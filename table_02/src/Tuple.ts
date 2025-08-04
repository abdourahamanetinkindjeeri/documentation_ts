/**
 * Utilisation des tuples pour définir des types de tableaux avec des types fixes.
 *
 * @remarks
 * Les tuples permettent de définir des tableaux avec un nombre fixe d'éléments et des types spécifiques pour chaque position.
 *
 *
 * @summary
 * Pourquoi : Pour définir des tableaux avec des types fixes.
 * Résout : Permet de travailler avec des structures de données fixes et typées.
 * Quand l'utiliser : Lorsqu'un tableau doit avoir un nombre fixe d'éléments avec des types spécifiques.
 */
type Coordonnees = [number, number];

const maPosition: Coordonnees = [14.6928, -17.4467];
console.log(`Latitude: ${maPosition[0]}, Longitude: ${maPosition[1]}`);
