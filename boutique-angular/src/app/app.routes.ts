import { Routes } from '@angular/router';

// Les composants de chaque page sont chargés à la demande (lazy loading).
export const routes: Routes = [
  { path: '', redirectTo: 'produits', pathMatch: 'full' },
  {
    path: 'produits',
    loadComponent: () => import('./pages/catalogue/catalogue').then(m => m.Catalogue)
  },
  {
    path: 'produits/:id',
    loadComponent: () => import('./pages/detail-produit/detail-produit').then(m => m.DetailProduit)
  },
  {
    path: 'panier',
    loadComponent: () => import('./pages/panier/panier').then(m => m.Panier)
  },
  { path: '**', redirectTo: 'produits' }
];
