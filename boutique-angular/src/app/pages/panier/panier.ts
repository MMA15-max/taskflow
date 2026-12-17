import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PanierService } from '../../services/panier.service';

@Component({
  selector: 'app-panier',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './panier.html',
  styleUrl: './panier.css'
})
export class Panier {
  readonly panier = inject(PanierService);
}
