import { Injectable, signal } from '@angular/core';
import { Produit } from '../models/produit.model';

@Injectable({ providedIn: 'root' })
export class ProduitService {
  private readonly donnees = signal<Produit[]>([
    {
      id: 1, nom: 'Casque Studio Air', prix: 649, categorie: 'Audio',
      description: 'Un casque confortable pour profiter de ta musique et étudier au calme.',
      image: 'images/casque.svg', couleur: 'lavande', etiquette: 'Coup de cœur', note: 4.9
    },
    {
      id: 2, nom: 'Enceinte Pulse Mini', prix: 399, categorie: 'Audio',
      description: 'Une enceinte portable compacte, avec un son puissant et un design épuré.',
      image: 'images/enceinte.svg', couleur: 'peche', etiquette: 'Nouveau', note: 4.8
    },
    {
      id: 3, nom: 'Montre Connect One', prix: 899, categorie: 'Tech',
      description: 'Une montre connectée élégante pour suivre tes activités au quotidien.',
      image: 'images/montre.svg', couleur: 'menthe', etiquette: 'Best-seller', note: 4.9
    },
    {
      id: 4, nom: 'Clavier Minimal 75', prix: 549, categorie: 'Bureau',
      description: 'Un clavier compact et agréable pour travailler et coder avec style.',
      image: 'images/clavier.svg', couleur: 'ciel', note: 4.7
    },
    {
      id: 5, nom: 'Écouteurs Pocket Buds', prix: 329, categorie: 'Audio',
      description: 'Des écouteurs légers et pratiques, toujours à portée de main.',
      image: 'images/ecouteurs.svg', couleur: 'rose', note: 4.6
    },
    {
      id: 6, nom: 'Manette Play Pro', prix: 459, categorie: 'Gaming',
      description: 'Une manette ergonomique pour tes moments de jeu et de détente.',
      image: 'images/manette.svg', couleur: 'lavande', etiquette: 'Populaire', note: 4.8
    },
    {
      id: 7, nom: 'Souris Wave', prix: 219, categorie: 'Bureau',
      description: 'Une souris sans fil au profil ergonomique pour les longues sessions.',
      image: 'images/souris.svg', couleur: 'peche', note: 4.7
    },
    {
      id: 8, nom: 'Appareil Snap Retro', prix: 1190, categorie: 'Tech',
      description: 'Un appareil au look vintage pour immortaliser les instants précieux.',
      image: 'images/appareil.svg', couleur: 'menthe', etiquette: 'Édition limitée', note: 4.9
    }
  ]);

  readonly produits = this.donnees.asReadonly();

  trouverParId(id: number): Produit | undefined {
    return this.produits().find(produit => produit.id === id);
  }
}
