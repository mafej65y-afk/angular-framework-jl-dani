import { Component, input, output } from '@angular/core';
import { TarjetaLibro } from '../tarjeta-libro/tarjeta-libro';
import { EstadoLectura, Libro } from '../../modelos/libro';

@Component({
  selector: 'app-columna-libros',
  imports: [TarjetaLibro],
  templateUrl: './columna-libros.html',
  styleUrl: './columna-libros.css',
})
export class ColumnaLibros {
  readonly titulo = input.required<string>();
  readonly estado = input.required<EstadoLectura>();
  readonly libros = input.required<Libro[]>();

  // La columna reenvía al padre los eventos de cada tarjeta.
  readonly cambiarEstado = output<{ id: string; estado: EstadoLectura }>();
  readonly valorar = output<{ id: string; valoracion: number }>();
  readonly borrar = output<string>();
}
