/**
 * Utilisation de l'héritage entre interfaces pour étendre les contrats.
 *
 * @remarks
 * Les interfaces peuvent hériter d'autres interfaces pour étendre leurs contrats.
 *
 *
 * @summary
 * Pourquoi : Pour étendre les contrats définis par les interfaces.
 * Résout : Permet une conception modulaire et extensible.
 * Quand l'utiliser : Lorsqu'une interface doit étendre les fonctionnalités d'une autre interface.
 */
interface Vehicule {
  marque: string;
  demarrer(): void;
}

interface Bus extends Vehicule {
  nombrePassagers: number;
  faireDuBruit(): void;
  rouler(): void;
}

const monBus: Bus = {
  marque: "Mercedes",
  nombrePassagers: 60,
  demarrer() {
    console.log("Démarrage du bus.");
  },
  faireDuBruit() {
    console.log("Le bus klaxonne  !");
  },
  rouler() {
    console.log("Le bus roule sur la route.");
  },
};

monBus.demarrer();
monBus.faireDuBruit();
monBus.rouler();
