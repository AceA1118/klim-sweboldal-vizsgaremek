import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Shop } from './pages/shop/shop';
import { Booking } from './pages/booking/booking';
import { Calculator } from './pages/calculator/calculator';
import { Invoice } from './pages/invoice/invoice';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'webshop', component: Shop },
  { path: 'idopontfoglalas', component: Booking },
  { path: 'kalkulator', component: Calculator },
  { path: 'szamlazas', component: Invoice },
];