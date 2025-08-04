/**
 * Utilisation des getters et des setters pour contrôler l'accès aux propriétés.
 *
 * @remarks
 * Les getters et les setters permettent de contrôler l'accès aux propriétés d'une classe.
 *
 *
 * @summary
 * Pourquoi : Pour encapsuler les données et contrôler leur accès.
 * Résout : Permet de valider et de modifier les données avant leur accès ou leur modification.
 * Quand l'utiliser : Pour définir des propriétés avec un accès contrôlé.
 */
class Eleve {
  private _nom: string;
  private _notes: number[] = [];

  constructor(nom: string) {
    this._nom = nom;
  }

  get nom(): string {
    return this._nom;
  }

  set nom(nouveauNom: string) {
    if (nouveauNom.trim().length > 0) {
      this._nom = nouveauNom;
    }
  }

  get moyenne(): number {
    if (this._notes.length === 0) return 0;
    const total = this._notes.reduce((s, note) => s + note, 0);
    return parseFloat((total / this._notes.length).toFixed(2));
  }

  ajouterNote(note: number): void {
    if (note >= 0 && note <= 20) {
      this._notes.push(note);
    } else {
      console.log(" Note invalide. Elle doit être entre 0 et 20.");
    }
  }

  get notes(): number[] {
    return [...this._notes];
  }
}

// Utilisation
const eleve = new Eleve("Fatou");
eleve.ajouterNote(16);
eleve.ajouterNote(18);
eleve.ajouterNote(12);
console.log(`Moyenne de ${eleve.nom} :`, eleve.moyenne);

eleve.nom = "Fatou Ndiaye";
console.log(` Nouveau nom : ${eleve.nom}`);

// Tentative de mauvaise note
eleve.ajouterNote(25);
console.log("📝 Notes : ", eleve.notes);
