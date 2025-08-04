/**
 * Utilisation des énumérations (Enum) en TypeScript.
 *
 * @remarks
 * Les énumérations permettent de définir un ensemble de constantes nommées.
 *
 * @example
 * ```typescript
 * enum Status {
 *   ACTIF = "ACTIF",
 *   INACTIF = "INACTIF"
 * }
 * ```
 *
 * @summary
 * Pourquoi : Pour définir des constantes nommées et organisées.
 * Résout : Améliore la lisibilité et la maintenabilité du code.
 * Quand l'utiliser : Pour définir des ensembles de valeurs constantes.
 */

// Énumération numérique (par défaut)
enum Direction {
  NORD,
  SUD,
  EST,
  OUEST
}

// Énumération avec valeurs explicites
enum Status {
  ACTIF = "ACTIF",
  INACTIF = "INACTIF",
  EN_ATTENTE = "EN_ATTENTE"
}

// Énumération avec valeurs numériques explicites
enum Priorite {
  BASSE = 1,
  MOYENNE = 2,
  HAUTE = 3,
  URGENTE = 4
}

// Utilisation des énumérations
let directionActuelle: Direction = Direction.NORD;
let statusUtilisateur: Status = Status.ACTIF;
let prioriteTache: Priorite = Priorite.HAUTE;

// Conversion et comparaison
let directionString: string = Direction[directionActuelle];
let estActif: boolean = statusUtilisateur === Status.ACTIF;
let estUrgente: boolean = prioriteTache >= Priorite.URGENTE;

console.log(`Direction: ${directionActuelle} (${directionString})`);
console.log(`Status: ${statusUtilisateur}`);
console.log(`Priorité: ${prioriteTache}`);
console.log(`Est actif: ${estActif}`);
console.log(`Est urgente: ${estUrgente}`);

// Itération sur les valeurs d'énumération
console.log("Toutes les directions:");
for (let dir in Direction) {
  if (isNaN(Number(dir))) {
    console.log(`- ${dir}: ${Direction[dir as keyof typeof Direction]}`);
  }
} 