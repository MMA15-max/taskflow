export interface Produit {
  id: number;
  nom: string;
  prix: number;
  categorie: string;
  description: string;
  image: string;
  couleur: string;
  etiquette?: string;
  note: number;
}
