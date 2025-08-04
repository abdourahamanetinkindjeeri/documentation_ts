"use strict";
/**
 * Exclut un fichier spécifique du processus de compilation TypeScript.
 *
 * @remarks
 * Ce concept est crucial pour éviter d'inclure des fichiers contenant des informations sensibles
 * ou des configurations spécifiques dans l'application finale.
 *
 * @example
 * ```typescript
 * const config = {
 *   "exclude": ["secrets.ts"]
 * };
 * ```
 *
 * @summary
 * Pourquoi : Pour protéger les informations sensibles.
 * Résout : Évite l'exposition accidentelle de données sensibles.
 * Quand l'utiliser : Lors de la configuration du projet pour exclure des fichiers spécifiques.
 */
