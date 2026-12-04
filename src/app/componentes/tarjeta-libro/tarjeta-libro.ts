import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Valoracion } from '../valoracion/valoracion';
import { ESTADOS, EstadoLectura, Libro } from '../../modelos/libro';

@Component({
  selector: 'app-tarjeta-libro',
  imports: [Valoracion, RouterLink],
  templateUrl: './tarjeta-libro.html',
  styleUrl: './tarjeta-libro.css',
})
export class TarjetaLibro {
  readonly libro = input.required<Libro>();

  // output(): eventos con los que la tarjeta avisa a su padre (hijo → padre).
  readonly cambiarEstado = output<{ id: string; estado: EstadoLectura }>();
  readonly valorar = output<{ id: string; valoracion: number }>();
  readonly borrar = output<string>();

  readonly estados = ESTADOS;
}