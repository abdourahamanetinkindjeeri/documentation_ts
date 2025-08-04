/**
 * Définition d'attributs en lecture seule dans les interfaces.
 *
 * @remarks
 * Les attributs en lecture seule ne peuvent être modifiés après leur initialisation.
 *
 *
 * @summary
 * Pourquoi : Pour protéger les données contre les modifications accidentelles.
 * Résout : Assure l'intégrité des données en empêchant leur modification.
 * Quand l'utiliser : Lorsqu'une propriété ne doit pas être modifiée après son initialisation.
 */

interface CompteBancaire {
  readonly numero: string;
  solde: number;
}

const monCompte: CompteBancaire = {
  numero: "SN123456789",
  solde: 100000,
};

monCompte.solde += 50000;
// monCompte.numero = "SN000000000"; // Erreur TS : propriété en lecture seule

console.log(monCompte);
