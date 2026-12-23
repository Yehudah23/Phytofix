import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';
import { adminGuard } from './admin.guard';

export const routes: Routes = [
	{ path: '', loadComponent: () => import('./hero/hero').then((m) => m.Hero) },
	{ path: 'home', loadComponent: () => import('./hero/hero').then((m) => m.Hero) },
	{ path: 'hero', loadComponent: () => import('./hero/hero').then((m) => m.Hero) },
	{ path: 'about', loadComponent: () => import('./about/about').then((m) => m.About) },
	{ path: 'products', loadComponent: () => import('./products/products').then((m) => m.Products) },
	{ path: 'team', loadComponent: () => import('./team/team').then((m) => m.Team) },
	{ path: 'contact', loadComponent: () => import('./contact/contact').then((m) => m.Contact) },
	{ path: 'signin', loadComponent: () => import('./signin/signin').then((m) => m.Signin) },
	{ path: 'signup', loadComponent: () => import('./signup/signup').then((m) => m.Signup) },
	{ path: 'admin-login', loadComponent: () => import('./admin-login/admin-login').then((m) => m.AdminLogin) },
	{ path: 'dashboard', loadComponent: () => import('./dashboard/dashboard').then((m) => m.Dashboard), canActivate: [authGuard] },
	{ path: 'cart', loadComponent: () => import('./cart/cart').then((m) => m.Cart), canActivate: [authGuard] },
	{ path: 'checkout', loadComponent: () => import('./checkout/checkout').then((m) => m.Checkout), canActivate: [authGuard] },
	{ path: 'admin', loadComponent: () => import('./admin/admin').then((m) => m.Admin), canActivate: [adminGuard] },
	{ path: 'news/:id', loadComponent: () => import('./news-detail/news-detail').then((m) => m.NewsDetail) },
];