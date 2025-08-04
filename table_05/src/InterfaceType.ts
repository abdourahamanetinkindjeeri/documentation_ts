/**
 * Utilisation des interfaces et types en TypeScript.
 *
 * @remarks
 * Les interfaces et types permettent de définir la structure des objets et des types personnalisés.
 *
 * @example
 * ```typescript
 * interface Utilisateur {
 *   nom: string;
 *   age: number;
 * }
 * ```
 *
 * @summary
 * Pourquoi : Pour définir des contrats de structure pour les objets.
 * Résout : Assure la cohérence des types et améliore la maintenabilité.
 * Quand l'utiliser : Pour définir la structure des objets et des types complexes.
 */

// Interface de base
interface UtilisateurInterface {
  id: number;
  nom: string;
  email: string;
  age?: number; // Propriété optionnelle
}

// Interface étendue
interface UtilisateurAdminInterface extends UtilisateurInterface {
  role: string;
  permissions: string[];
}

// Type alias
type PointInterface = {
  x: number;
  y: number;
};

// Type union
type StatusInterface = "actif" | "inactif" | "en_attente";

// Type intersection
type UtilisateurAvecAdresseInterface = UtilisateurInterface & {
  adresse: {
    rue: string;
    ville: string;
    codePostal: string;
  };
};

// Utilisation des interfaces
let utilisateurInterface: UtilisateurInterface = {
  id: 1,
  nom: "Jean Dupont",
  email: "jean@example.com",
  age: 30
};

let adminInterface: UtilisateurAdminInterface = {
  id: 2,
  nom: "Marie Admin",
  email: "marie@example.com",
  role: "administrateur",
  permissions: ["lecture", "ecriture", "suppression"]
};

// Utilisation des types
let pointInterface: PointInterface = { x: 10, y: 20 };
let statusInterface: StatusInterface = "actif";

let utilisateurAvecAdresseInterface: UtilisateurAvecAdresseInterface = {
  id: 3,
  nom: "Pierre Martin",
  email: "pierre@example.com",
  adresse: {
    rue: "123 Rue de la Paix",
    ville: "Paris",
    codePostal: "75001"
  }
};

// Fonction avec interface
function afficherUtilisateurInterface(user: UtilisateurInterface): void {
  console.log(`ID: ${user.id}, Nom: ${user.nom}, Email: ${user.email}`);
  if (user.age) {
    console.log(`Âge: ${user.age}`);
  }
}

// Fonction avec type union
function traiterStatusInterface(status: StatusInterface): string {
  switch (status) {
    case "actif":
      return "Utilisateur actif";
    case "inactif":
      return "Utilisateur inactif";
    case "en_attente":
      return "Utilisateur en attente";
  }
}

console.log("Utilisateur standard:");
afficherUtilisateurInterface(utilisateurInterface);

console.log("\nAdministrateur:");
afficherUtilisateurInterface(adminInterface);
console.log(`Rôle: ${adminInterface.role}, Permissions: ${adminInterface.permissions.join(", ")}`);

console.log(`\nPoint: (${pointInterface.x}, ${pointInterface.y})`);
console.log(`Status: ${traiterStatusInterface(statusInterface)}`);

console.log("\nUtilisateur avec adresse:");
afficherUtilisateurInterface(utilisateurAvecAdresseInterface);
console.log(`Adresse: ${utilisateurAvecAdresseInterface.adresse.rue}, ${utilisateurAvecAdresseInterface.adresse.ville}`); 