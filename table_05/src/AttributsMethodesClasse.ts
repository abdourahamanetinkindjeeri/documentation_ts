/**
 * Utilisation des attributs et méthodes de classe en TypeScript.
 *
 * @remarks
 * Les classes permettent de définir des attributs et méthodes avec différents niveaux d'accès.
 *
 * @example
 * ```typescript
 * class Utilisateur {
 *   private nom: string;
 *   public age: number;
 *   constructor(nom: string, age: number) {
 *     this.nom = nom;
 *     this.age = age;
 *   }
 * }
 * ```
 *
 * @summary
 * Pourquoi : Pour organiser le code en objets avec des propriétés et comportements.
 * Résout : Permet de créer des structures de données complexes avec encapsulation.
 * Quand l'utiliser : Pour modéliser des entités du monde réel avec leurs propriétés et actions.
 */

// Classe de base avec différents types d'attributs
class UtilisateurClasse {
  // Attributs publics
  public nom: string;
  public age: number;
  
  // Attributs privés
  private email: string;
  private motDePasse: string;
  
  // Attributs protégés
  protected dateCreation: Date;
  
  // Attributs en lecture seule
  public readonly id: number;
  
  // Attributs statiques
  public static nombreUtilisateurs: number = 0;
  
  // Constructeur
  constructor(nom: string, age: number, email: string, motDePasse: string) {
    this.nom = nom;
    this.age = age;
    this.email = email;
    this.motDePasse = motDePasse;
    this.dateCreation = new Date();
    this.id = ++UtilisateurClasse.nombreUtilisateurs;
  }
  
  // Méthodes publiques
  public afficherInfo(): void {
    console.log(`ID: ${this.id}, Nom: ${this.nom}, Âge: ${this.age}`);
  }
  
  public changerNom(nouveauNom: string): void {
    this.nom = nouveauNom;
    console.log(`Nom changé pour: ${this.nom}`);
  }
  
  // Méthodes privées
  private validerEmail(email: string): boolean {
    return email.includes('@');
  }
  
  // Méthodes protégées
  protected obtenirEmail(): string {
    return this.email;
  }
  
  // Méthodes statiques
  public static creerUtilisateur(nom: string, age: number, email: string): UtilisateurClasse {
    return new UtilisateurClasse(nom, age, email, 'motdepasse123');
  }
  
  // Getters et Setters
  public get getEmail(): string {
    return this.email;
  }
  
  public set setEmail(email: string) {
    if (this.validerEmail(email)) {
      this.email = email;
    } else {
      throw new Error('Email invalide');
    }
  }
}

// Classe qui hérite d'Utilisateur
class UtilisateurPremium extends UtilisateurClasse {
  private abonnement: string;
  private privileges: string[];
  
  constructor(nom: string, age: number, email: string, motDePasse: string, abonnement: string) {
    super(nom, age, email, motDePasse);
    this.abonnement = abonnement;
    this.privileges = ['support_prioritaire', 'contenu_exclusif'];
  }
  
  // Méthode publique qui utilise une méthode protégée du parent
  public afficherEmail(): void {
    console.log(`Email: ${this.obtenirEmail()}`);
  }
  
  // Méthode spécifique à la classe fille
  public afficherPrivileges(): void {
    console.log(`Privilèges: ${this.privileges.join(', ')}`);
  }
  
  // Surcharge de méthode
  public afficherInfo(): void {
    super.afficherInfo();
    console.log(`Abonnement: ${this.abonnement}`);
  }
}

// Classe abstraite
abstract class FormeClasse {
  protected couleur: string;
  
  constructor(couleur: string) {
    this.couleur = couleur;
  }
  
  // Méthode abstraite
  abstract calculerAire(): number;
  
  // Méthode concrète
  public afficherCouleur(): void {
    console.log(`Couleur: ${this.couleur}`);
  }
}

// Classe concrète qui hérite de Forme
class CercleClasse extends FormeClasse {
  private rayon: number;
  
  constructor(couleur: string, rayon: number) {
    super(couleur);
    this.rayon = rayon;
  }
  
  // Implémentation de la méthode abstraite
  public calculerAire(): number {
    return Math.PI * this.rayon * this.rayon;
  }
  
  // Méthode spécifique
  public calculerPerimetre(): number {
    return 2 * Math.PI * this.rayon;
  }
}

// Interface pour les classes
interface ICalculatrice {
  additionner(a: number, b: number): number;
  multiplier(a: number, b: number): number;
  obtenirHistorique(): number[];
}

// Classe qui implémente une interface
class Calculatrice implements ICalculatrice {
  private historique: number[] = [];
  
  public additionner(a: number, b: number): number {
    const resultat = a + b;
    this.historique.push(resultat);
    return resultat;
  }
  
  public multiplier(a: number, b: number): number {
    const resultat = a * b;
    this.historique.push(resultat);
    return resultat;
  }
  
  public obtenirHistorique(): number[] {
    return [...this.historique];
  }
}

// Utilisation des classes
console.log("=== ATTRIBUTS ET MÉTHODES DE CLASSE ===");

// Test de la classe Utilisateur
const utilisateur1 = new UtilisateurClasse("Jean", 30, "jean@example.com", "password123");
const utilisateur2 = new UtilisateurClasse("Marie", 25, "marie@example.com", "password456");

console.log("\n=== UTILISATEURS ===");
utilisateur1.afficherInfo();
utilisateur2.afficherInfo();

utilisateur1.changerNom("Jean-Pierre");
utilisateur1.afficherInfo();

console.log(`Nombre total d'utilisateurs: ${UtilisateurClasse.nombreUtilisateurs}`);

// Test de la classe UtilisateurPremium
const utilisateurPremium = new UtilisateurPremium("Pierre", 35, "pierre@example.com", "password789", "Premium");
console.log("\n=== UTILISATEUR PREMIUM ===");
utilisateurPremium.afficherInfo();
utilisateurPremium.afficherEmail();
utilisateurPremium.afficherPrivileges();

// Test de la classe Cercle
const cercleClasse = new CercleClasse("rouge", 5);
console.log("\n=== FORME ===");
cercleClasse.afficherCouleur();
console.log(`Aire du cercle: ${cercleClasse.calculerAire()}`);
console.log(`Périmètre du cercle: ${cercleClasse.calculerPerimetre()}`);

// Test de la classe Calculatrice
const calculatrice = new Calculatrice();
console.log("\n=== CALCULATRICE ===");
console.log(`Addition: ${calculatrice.additionner(5, 3)}`);
console.log(`Multiplication: ${calculatrice.multiplier(4, 6)}`);
console.log(`Historique: ${calculatrice.obtenirHistorique()}`);

// Test de création statique
const utilisateurStatique = UtilisateurClasse.creerUtilisateur("Sophie", 28, "sophie@example.com");
console.log("\n=== UTILISATEUR CRÉÉ STATIQUEMENT ===");
utilisateurStatique.afficherInfo(); 