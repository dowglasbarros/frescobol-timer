import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'Frescobol Speed Tracker! - Contador de Pontos Oficial de Frescobol e Regras',
  },
  {
    path: 'privacidade',
    loadComponent: () =>
      import('./pages/privacidade/privacidade.component').then((m) => m.PrivacidadeComponent),
    title: 'Política de Privacidade - Frescobol Speed Tracker!',
  },
  {
    path: 'termos',
    loadComponent: () => import('./pages/termos/termos.component').then((m) => m.TermosComponent),
    title: 'Termos de Uso - Frescobol Speed Tracker!',
  },
  {
    path: 'contato',
    loadComponent: () =>
      import('./pages/contato/contato.component').then((m) => m.ContatoComponent),
    title: 'Contato - Frescobol Speed Tracker!',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
