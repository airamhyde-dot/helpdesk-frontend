import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./components/dashboard/dashboard').then(m => m.DashboardComponent)
  },
  {
    path: 'tickets',
    loadComponent: () => import('./components/ticket-list/ticket-list').then(m => m.TicketListComponent)
  },
  {
    path: 'tickets/nuevo',
    loadComponent: () => import('./components/ticket-form/ticket-form').then(m => m.TicketFormComponent)
  }
];