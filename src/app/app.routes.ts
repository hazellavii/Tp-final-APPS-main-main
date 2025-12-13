import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home-page/home-page').then(
        (m) => m.HomePage
      ),
  },
  {
    path: 'restaurant/:id',
    loadComponent: () =>
      import('./pages/restaurant-menu-page/restaurant-menu-page').then(
        (m) => m.MenuPage
      ),
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard-page/dashboard-page').then(
        (m) => m.DashboardPage
      ),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found-page/not-found-page').then(
        (m) => m.NotFoundPage
      ),
  },
  {
    path: 'product/:id',
    loadComponent: () =>
      import('./pages/product-detail-page/product-detail-page').then(
        m => m.ProductDetailPage
      ),
  },
  ////
  {
    path: 'login',
    loadComponent: () =>
      import('./components/login-component/login-component').then(
        m => m.LoginComponent
      ),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./pages/register-page/register-page').then(m => m.RegisterPage),
  },
  {
    path: '', redirectTo: '/home', pathMatch: 'full' 
  }
  
  
];


