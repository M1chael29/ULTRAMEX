import { Routes } from '@angular/router';
import { Servicios } from './components/servicios/servicios';
// 1. Importamos las páginas nuevas
import { Nosotros } from './components/nosotros/nosotros';
import { RedNacional } from './components/red-nacional/red-nacional';
import { Contacto } from './components/contacto/contacto';

export const routes: Routes = [
  // 2. Le decimos al Router a dónde ir con cada ruta
  { path: '', component: Servicios }, // Inicio por defecto
  { path: 'servicios', component: Servicios },
  { path: 'nosotros', component: Nosotros },
  { path: 'red-nacional', component: RedNacional },
  { path: 'contacto', component: Contacto }
];