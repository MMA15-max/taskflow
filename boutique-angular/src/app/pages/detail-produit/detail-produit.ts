import { Component, inject, input, computed } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProduitService } from '../../services/produit.service';
import { PanierService } from '../../services/panier.service';

@Component({
  selector: 'app-detail-produit',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './detail-produit.html',
  styleUrl: './detail-produit.css'
})
export class DetailProduit {
  // La route /produits/:id fournit directement ce paramètre (page 22).
  readonly id = input.required<string>();
  readonly produitService = inject(ProduitService);
  readonly panier = inject(PanierService);
  readonly produit = computed(() =>
    this.produitService.trouverParId(Number(this.id()))
  );

  ajouter(): void {
    const produit = this.produit();
    if (produit) this.panier.ajouter(produit);
  }
}
