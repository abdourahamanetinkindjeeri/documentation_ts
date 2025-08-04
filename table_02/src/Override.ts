/**
 * Utilisation du mot-clé `override` pour indiquer qu'une méthode remplace une méthode de la classe parente.
 *
 * @remarks
 * Le mot-clé `override` est utilisé pour indiquer explicitement qu'une méthode est destinée à remplacer une méthode de la classe parente.
 *
 *
 *
 * @summary
 * Pourquoi : Pour indiquer explicitement qu'une méthode remplace une méthode de la classe parente.
 * Résout : Rend le code plus lisible et intentionnel.
 * Quand l'utiliser : Lorsqu'une méthode est destinée à remplacer une méthode de la classe parente.
 */

class Paiement {
  effectuer() {
    console.log("Paiement standard effectué.");
  }
}

class PaiementMobile extends Paiement {
  override effectuer() {
    console.log("Paiement via Mobile Money effectué.");
  }
}

const paiement = new PaiementMobile();
paiement.effectuer();
