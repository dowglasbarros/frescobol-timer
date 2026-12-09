import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'FrescoGo! - Contador de Pontos Oficial de Frescobol e Regras',
  },
  {
    path: 'privacidade',
    loadComponent: () =>
      import('./pages/privacidade/privacidade.component').then((m) => m.PrivacidadeComponent),
    title: 'Política de Privacidade - FrescoGo!',
  },
  {
    path: 'termos',
    loadComponent: () => import('./pages/termos/termos.component').then((m) => m.TermosComponent),
    title: 'Termos de Uso - FrescoGo!',
  },
  {
    path: 'contato',
    loadComponent: () =>
      import('./pages/contato/contato.component').then((m) => m.ContatoComponent),
    title: 'Contato - FrescoGo!',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
