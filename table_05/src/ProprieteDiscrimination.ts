/**
 * Utilisation des propriétés de discrimination en TypeScript.
 *
 * @remarks
 * Les propriétés de discrimination permettent de distinguer les types dans une union.
 *
 * @example
 * ```typescript
 * type Forme = { type: "cercle"; rayon: number } | { type: "rectangle"; largeur: number; hauteur: number };
 * ```
 *
 * @summary
 * Pourquoi : Pour créer des unions de types avec une propriété commune qui permet de les distinguer.
 * Résout : Permet de traiter différents types de manière sûre et type-safe.
 * Quand l'utiliser : Quand vous avez des types similaires mais avec des propriétés différentes.
 */

// Types avec propriété de discrimination
type FormeDiscrimination = 
  | { type: "cercle"; rayon: number }
  | { type: "rectangle"; largeur: number; hauteur: number }
  | { type: "carre"; cote: number };

// Fonction qui utilise la propriété de discrimination
function calculerAireDiscrimination(forme: FormeDiscrimination): number {
  switch (forme.type) {
    case "cercle":
      return Math.PI * forme.rayon * forme.rayon;
    case "rectangle":
      return forme.largeur * forme.hauteur;
    case "carre":
      return forme.cote * forme.cote;
  }
}

// Types d'événements avec propriété de discrimination
type Evenement = 
  | { type: "click"; x: number; y: number }
  | { type: "keypress"; key: string }
  | { type: "scroll"; direction: "up" | "down" };

// Fonction pour traiter les événements
function traiterEvenement(evenement: Evenement): void {
  switch (evenement.type) {
    case "click":
      console.log(`Clic à la position (${evenement.x}, ${evenement.y})`);
      break;
    case "keypress":
      console.log(`Touche pressée: ${evenement.key}`);
      break;
    case "scroll":
      console.log(`Défilement vers le ${evenement.direction}`);
      break;
  }
}

// Types de messages avec propriété de discrimination
type Message = 
  | { type: "success"; message: string; data?: any }
  | { type: "error"; message: string; code: number }
  | { type: "warning"; message: string; level: "low" | "medium" | "high" };

// Fonction pour afficher les messages
function afficherMessage(message: Message): void {
  switch (message.type) {
    case "success":
      console.log(`✅ ${message.message}`);
      if (message.data) {
        console.log("Données:", message.data);
      }
      break;
    case "error":
      console.log(`❌ ${message.message} (Code: ${message.code})`);
      break;
    case "warning":
      console.log(`⚠️ ${message.message} (Niveau: ${message.level})`);
      break;
  }
}

// Types d'actions avec propriété de discrimination
type Action = 
  | { type: "ADD_TODO"; payload: { id: number; text: string } }
  | { type: "REMOVE_TODO"; payload: { id: number } }
  | { type: "TOGGLE_TODO"; payload: { id: number } }
  | { type: "SET_FILTER"; payload: { filter: "all" | "active" | "completed" } };

// Fonction pour traiter les actions
function traiterAction(action: Action): void {
  switch (action.type) {
    case "ADD_TODO":
      console.log(`Ajouter todo: ${action.payload.text} (ID: ${action.payload.id})`);
      break;
    case "REMOVE_TODO":
      console.log(`Supprimer todo avec ID: ${action.payload.id}`);
      break;
    case "TOGGLE_TODO":
      console.log(`Basculer todo avec ID: ${action.payload.id}`);
      break;
    case "SET_FILTER":
      console.log(`Définir filtre: ${action.payload.filter}`);
      break;
  }
}

// Types de requêtes API avec propriété de discrimination
type RequeteAPI = 
  | { type: "GET"; url: string; params?: Record<string, string> }
  | { type: "POST"; url: string; data: any }
  | { type: "PUT"; url: string; data: any; id: number }
  | { type: "DELETE"; url: string; id: number };

// Fonction pour exécuter les requêtes
function executerRequete(requete: RequeteAPI): void {
  switch (requete.type) {
    case "GET":
      console.log(`GET ${requete.url}`);
      if (requete.params) {
        console.log("Paramètres:", requete.params);
      }
      break;
    case "POST":
      console.log(`POST ${requete.url}`);
      console.log("Données:", requete.data);
      break;
    case "PUT":
      console.log(`PUT ${requete.url}/${requete.id}`);
      console.log("Données:", requete.data);
      break;
    case "DELETE":
      console.log(`DELETE ${requete.url}/${requete.id}`);
      break;
  }
}

// Utilisation des types avec propriété de discrimination
console.log("=== PROPRIÉTÉS DE DISCRIMINATION ===");

// Test des formes
const cercleDiscrimination: FormeDiscrimination = { type: "cercle", rayon: 5 };
const rectangleDiscrimination: FormeDiscrimination = { type: "rectangle", largeur: 10, hauteur: 5 };
const carreDiscrimination: FormeDiscrimination = { type: "carre", cote: 7 };

console.log(`Aire du cercle: ${calculerAireDiscrimination(cercleDiscrimination)}`);
console.log(`Aire du rectangle: ${calculerAireDiscrimination(rectangleDiscrimination)}`);
console.log(`Aire du carré: ${calculerAireDiscrimination(carreDiscrimination)}`);

// Test des événements
const evenementClick: Evenement = { type: "click", x: 100, y: 200 };
const evenementKeypress: Evenement = { type: "keypress", key: "Enter" };
const evenementScroll: Evenement = { type: "scroll", direction: "down" };

console.log("\n=== ÉVÉNEMENTS ===");
traiterEvenement(evenementClick);
traiterEvenement(evenementKeypress);
traiterEvenement(evenementScroll);

// Test des messages
const messageSuccess: Message = { type: "success", message: "Opération réussie", data: { id: 1 } };
const messageError: Message = { type: "error", message: "Erreur de connexion", code: 500 };
const messageWarning: Message = { type: "warning", message: "Attention", level: "medium" };

console.log("\n=== MESSAGES ===");
afficherMessage(messageSuccess);
afficherMessage(messageError);
afficherMessage(messageWarning);

// Test des actions
const actionAdd: Action = { type: "ADD_TODO", payload: { id: 1, text: "Apprendre TypeScript" } };
const actionRemove: Action = { type: "REMOVE_TODO", payload: { id: 1 } };
const actionToggle: Action = { type: "TOGGLE_TODO", payload: { id: 1 } };
const actionFilter: Action = { type: "SET_FILTER", payload: { filter: "active" } };

console.log("\n=== ACTIONS ===");
traiterAction(actionAdd);
traiterAction(actionRemove);
traiterAction(actionToggle);
traiterAction(actionFilter);

// Test des requêtes API
const requeteGet: RequeteAPI = { type: "GET", url: "/api/users", params: { page: "1" } };
const requetePost: RequeteAPI = { type: "POST", url: "/api/users", data: { nom: "Jean" } };
const requetePut: RequeteAPI = { type: "PUT", url: "/api/users", data: { nom: "Jean" }, id: 1 };
const requeteDelete: RequeteAPI = { type: "DELETE", url: "/api/users", id: 1 };

console.log("\n=== REQUÊTES API ===");
executerRequete(requeteGet);
executerRequete(requetePost);
executerRequete(requetePut);
executerRequete(requeteDelete); 