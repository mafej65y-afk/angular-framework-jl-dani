import { Routes } from '@angular/router';
import { Estanteria } from './paginas/estanteria/estanteria';
import { DetalleLibro } from './paginas/detalle-libro/detalle-libro';

// Rutas de la web: cada dirección pinta un componente dentro del <router-outlet> de App.
export const routes: Routes = [
  { path: '', component: Estanteria, title: 'Mi Estantería' },
  { path: 'libro/:id', component: DetalleLibro, title: 'Ficha del libro · Mi Estantería' },
  // Cualquier otra dirección vuelve a la estantería
  { path: '**', redirectTo: '' },
];