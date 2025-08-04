"use strict";
/**
 * Ajoute des métadonnées ou des comportements supplémentaires aux propriétés de classe.
 *
 * @remarks
 * Cela permet d'étendre les fonctionnalités des propriétés de classe de manière modulaire et réutilisable.
 *
 *
 * @summary
 * Pourquoi : Pour étendre les fonctionnalités des propriétés.
 * Résout : Ajoute des comportements supplémentaires aux propriétés.
 * Quand l'utiliser : Pour la validation ou la transformation des données.
 */
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
function enumerable(value) {
    return function (target, propertyKey, descriptor) {
        descriptor.enumerable = value;
    };
}
class Exemple {
    methode() { }
}
__decorate([
    enumerable(false)
], Exemple.prototype, "methode", null);
