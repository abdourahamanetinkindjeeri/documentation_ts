"use strict";
/**
 * Fournit des valeurs par défaut pour les variables qui peuvent être `null` ou `undefined`.
 *
 * @remarks
 * Cela permet de gérer les valeurs nulles ou indéfinies de manière concise et sûre, évitant ainsi les erreurs potentielles.
 *
 *
 * @summary
 * Pourquoi : Pour définir des valeurs par défaut.
 * Résout : Gère les valeurs nulles ou indéfinies de manière sûre.
 * Quand l'utiliser : Pour les variables qui peuvent ne pas être définies.
 */
const configuration = null;
const configParDefaut = configuration !== null && configuration !== void 0 ? configuration : { param: "valeur par défaut" };
