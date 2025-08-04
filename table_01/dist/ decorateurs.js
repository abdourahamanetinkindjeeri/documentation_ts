"use strict";
/**
 * Ajoute des fonctionnalités supplémentaires aux classes et aux méthodes.
 *
 * @remarks
 * Cela permet d'ajouter des comportements supplémentaires aux classes et aux méthodes de manière modulaire et réutilisable.
 *
 * @example
 * ```typescript
 * function logExecutionTime(cible: any, nomMethode: string, descripteur: PropertyDescriptor) {
 *   const methodeOriginale = descripteur.value;
 *   descripteur.value = function (...args: any[]) {
 *     console.time(nomMethode);
 *     const resultat = methodeOriginale.apply(this, args);
 *     console.timeEnd(nomMethode);
 *     return resultat;
 *   };
 *   return descripteur;
 * }
 *
 * class Calculatrice {
 *   @logExecutionTime
 *   additionner(a: number, b: number): number {
 *     return a + b;
 *   }
 * }
 * ```
 *
 * @summary
 * Pourquoi : Pour ajouter des fonctionnalités transversales.
 * Résout : Ajoute des comportements supplémentaires de manière modulaire.
 * Quand l'utiliser : Pour le logging, la validation, ou la gestion des erreurs.
 */
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
function logExecutionTime(cible, nomMethode, descripteur) {
    const methodeOriginale = descripteur.value;
    descripteur.value = function (...args) {
        console.time(nomMethode);
        const resultat = methodeOriginale.apply(this, args);
        console.timeEnd(nomMethode);
        return resultat;
    };
    return descripteur;
}
class Calculatrice {
    additionner(a, b) {
        return a + b;
    }
}
__decorate([
    logExecutionTime
], Calculatrice.prototype, "additionner", null);
