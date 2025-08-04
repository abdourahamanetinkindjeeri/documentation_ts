/**
 * Utilisation des modificateurs d'accès `private` et `public` pour contrôler la visibilité des membres de classe.
 *
 * @remarks
 * Les modificateurs d'accès permettent de définir la visibilité des propriétés et des méthodes.
 *
 * @example
 * ```typescript
 * class Compte {
 *   private solde: number;
 *
 *   constructor(soldeInitial: number) {
 *     this.solde = soldeInitial;
 *   }
 *
 *   public deposer(montant: number) {
 *     this.solde += montant;
 *   }
 * }
 *
 * const compte = new Compte(100);
 * compte.deposer(50);
 * ```
 *
 * @summary
 * Pourquoi : Pour encapsuler les données et contrôler leur accès.
 * Résout : Protège les données internes et expose uniquement ce qui est nécessaire.
 * Quand l'utiliser : Pour définir l'interface publique d'une classe et masquer les détails d'implémentation.
 */

class Compte {
  private solde: number;

  constructor(soldeInitial: number) {
    this.solde = soldeInitial;
  }

  public deposer(montant: number) {
    this.solde += montant;
  }
}

const compte = new Compte(100);
compte.deposer(50);
