import { Injectable, signal, computed } from '@angular/core';
import { Produit } from '../models/produit.model';
import { LignePanier } from '../models/ligne-panier.model';

@Injectable({ providedIn: 'root' })
export class PanierService {
  private readonly etat = signal<LignePanier[]>([]);
  readonly lignes = this.etat.asReadonly();

  // computed() recalcule automatiquement les valeurs à partir du signal.
  readonly nombre = computed(() =>
    this.lignes().reduce((total, ligne) => total + ligne.quantite, 0)
  );
  readonly total = computed(() =>
    this.lignes().reduce((total, ligne) => total + ligne.produit.prix * ligne.quantite, 0)
  );

  ajouter(produit: Produit): void {
    this.etat.update(lignes => {
      const dejaPresent = lignes.some(ligne => ligne.produit.id === produit.id);
      if (dejaPresent) {
        return lignes.map(ligne =>
          ligne.produit.id === produit.id
            ? { ...ligne, quantite: ligne.quantite + 1 }
            : ligne
        );
      }
      return [...lignes, { produit, quantite: 1 }];
    });
  }

  diminuer(id: number): void {
    this.etat.update(lignes => lignes
      .map(ligne => ligne.produit.id === id
        ? { ...ligne, quantite: ligne.quantite - 1 }
        : ligne)
      .filter(ligne => ligne.quantite > 0)
    );
  }

  supprimer(id: number): void {
    this.etat.update(lignes =>
      lignes.filter(ligne => ligne.produit.id !== id)
    );
  }

  vider(): void {
    this.etat.set([]);
  }
}
