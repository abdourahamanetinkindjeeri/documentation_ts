/**
 * Utilisation d'un constructeur privé pour limiter l'instanciation directe d'une classe.
 *
 * @remarks
 * Un constructeur privé empêche l'instanciation directe d'une classe, souvent utilisé dans le
 * cadre du pattern Singleton.
 *
 * @example
 * ```typescript
 * class Singleton {
 *   private static instance: Singleton;
 *
 *   private constructor() {}
 *
 *   public static getInstance(): Singleton {
 *     if (!Singleton.instance) {
 *       Singleton.instance = new Singleton();
 *     }
 *     return Singleton.instance;
 *   }
 * }
 *
 * const instance = Singleton.getInstance();
 * ```
 *
 * @summary
 * Pourquoi : Pour contrôler l'instanciation des objets.
 * Résout : Limite la création d'instances à une seule instance (Singleton).
 * Quand l'utiliser : Lorsqu'un seul objet est nécessaire pour coordonner des actions à travers un système.
 */

class Singleton {
  private static instance: Singleton;

  private constructor() {}

  public static getInstance(): Singleton {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }
}

const instance = Singleton.getInstance();
