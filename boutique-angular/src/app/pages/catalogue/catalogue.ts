import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProduitCard } from '../../components/produit-card/produit-card';
import { Encart } from '../../components/encart/encart';
import { ProduitService } from '../../services/produit.service';
import { PanierService } from '../../services/panier.service';

@Component({
  selector: 'app-catalogue',
  imports: [FormsModule, RouterLink, ProduitCard, Encart],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css'
})
export class Catalogue {
  readonly produitsService = inject(ProduitService);
  readonly panier = inject(PanierService);

  readonly categories = ['Tous', 'Audio', 'Tech', 'Bureau', 'Gaming'];
  readonly recherche = signal('');
  readonly categorie = signal('Tous');

  readonly produitsFiltres = computed(() => {
    const texte = this.recherche().trim().toLowerCase();
    const categorie = this.categorie();
    return this.produitsService.produits().filter(produit =>
      (categorie === 'Tous' || produit.categorie === categorie) &&
      produit.nom.toLowerCase().includes(texte)
    );
  });
}
