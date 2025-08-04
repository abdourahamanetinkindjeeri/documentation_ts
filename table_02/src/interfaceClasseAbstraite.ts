/**
 * Utilisation des interfaces et des classes abstraites pour définir des contrats et des implémentations partielles.
 *
 * @remarks
 * Les interfaces définissent des contrats, tandis que les classes abstraites peuvent fournir des implémentations partielles.
 *
 *
 * @summary
 * Pourquoi : Pour définir des comportements communs et des implémentations partielles.
 * Résout : Permet une conception flexible et extensible.
 * Quand l'utiliser : Pour définir des comportements communs et des implémentations partielles dans une hiérarchie de classes.
 */

abstract class Vehicule {
  abstract faireDuBruit(): void;

  rouler() {
    console.log("Le véhicule roule sur la route");
  }
}

class Voiture extends Vehicule {
  faireDuBruit(): void {
    console.log("Vroum vroum !");
  }
}

const maVoiture = new Voiture();
maVoiture.faireDuBruit();
maVoiture.rouler();
