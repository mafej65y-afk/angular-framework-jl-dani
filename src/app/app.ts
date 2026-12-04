import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { Cabecera } from './componentes/cabecera/cabecera';
import { LibrosService } from './servicios/libros';

// Componente raíz: cabecera, <router-outlet> y pie. Las páginas son Estanteria (/) y DetalleLibro (/libro/:id);
// los libros están en LibrosService, que comparten las dos.
@Component({
  selector: 'app-root',
  imports: [Cabecera, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly router = inject(Router);

  readonly libros = inject(LibrosService).libros;

  // true en la portada (/): solo allí está el formulario al que lleva el botón «+ Añadir libro».
  // toSignal convierte los avisos del router (cada vez que termina una navegación) en una signal.
  readonly enPortada = toSignal(
    this.router.events.pipe(
      filter((evento) => evento instanceof NavigationEnd),
      map(() => this.router.url.split('#')[0] === '/'),
    ),
    { initialValue: true },
  );
} 