/**
 * Utilise les signatures d'index pour créer des objets avec des propriétés dynamiques.
 *
 * @remarks
 * Cela permet de définir des objets flexibles qui peuvent contenir un nombre variable de propriétés,
 * tout en maintenant la sécurité des types.
 *
 * @example
 * ```typescript
 * interface Dictionnaire {
 *   [clé: string]: number;
 * }
 *
 * const ages: Dictionnaire = {
 *   "Alice": 30,
 *   "Bob": 25
 * };
 * ```
 *
 * @summary
 * Pourquoi : Pour gérer des données dynamiques.
 * Résout : Permet des objets flexibles avec des propriétés dynamiques.
 * Quand l'utiliser : Lorsque les noms des propriétés ne sont pas connus à l'avance.
 */

interface Dictionnaire {
  [key: string]: number;
}
const ages: Dictionnaire = {
  Alice: 30,
  Bob: 25,
};
