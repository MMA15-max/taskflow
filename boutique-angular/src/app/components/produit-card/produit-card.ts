import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Produit } from '../../models/produit.model';

@Component({
  selector: 'app-produit-card',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './produit-card.html',
  styleUrl: './produit-card.css'
})
export class ProduitCard {
  produit = input.required<Produit>();
  ajoute = output<Produit>();

  ajouterAuPanier(): void {
    this.ajoute.emit(this.produit());
  }
}
