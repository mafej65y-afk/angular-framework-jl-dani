import { ViewportScroller } from '@angular/common';
import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Valoracion } from '../../componentes/valoracion/valoracion';
import { ESTADOS } from '../../modelos/libro';
import { LibrosService } from '../../servicios/libros';

// Página con la ficha de un libro (ruta /libro/:id): datos, valoración y notas personales.
@Component({
  selector: 'app-detalle-libro',
  imports: [RouterLink, Valoracion],
  templateUrl: './detalle-libro.html',
  styleUrl: './detalle-libro.css',
})
export class DetalleLibro {
  private readonly datos = inject(LibrosService);

  // Gracias a withComponentInputBinding (app.config.ts), el :id de la dirección llega como input.
  readonly id = input.required<string>();

  // undefined si el libro no existe (se ha quitado o el enlace está mal escrito)
  readonly libro = computed(() => this.datos.buscar(this.id()));
  readonly nombreEstado = computed(() => ESTADOS.find((e) => e.id === this.libro()?.estado)?.nombre ?? '');
  readonly mensaje = signal('');

  constructor() {
    // Al abrir la ficha se empieza arriba, no en el scroll que tenía la estantería.
    inject(ViewportScroller).scrollToPosition([0, 0]);
  }

  valorar(valoracion: number): void {
    this.datos.valorar({ id: this.id(), valoracion });
  }

  guardarNotas(texto: string): void {
    this.datos.guardarNotas(this.id(), texto.trim());
    this.mensaje.set('Notas guardadas.');
  }
}