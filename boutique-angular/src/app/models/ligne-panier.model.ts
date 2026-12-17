import { Produit } from './produit.model';

export interface LignePanier {
  produit: Produit;
  quantite: number;
}
