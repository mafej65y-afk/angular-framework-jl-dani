import { Component, computed, inject, signal } from '@angular/core';
import { BuscadorLibros } from '../../componentes/buscador-libros/buscador-libros';
import { FormularioLibro } from '../../componentes/formulario-libro/formulario-libro';
import { ColumnaLibros } from '../../componentes/columna-libros/columna-libros';
import { ESTADOS } from '../../modelos/libro';
import { LibrosService, normalizar } from '../../servicios/libros';

// Página principal (ruta vacía, /): buscador, las tres baldas y el formulario.
//   Estanteria ──input──▶ BuscadorLibros, FormularioLibro, ColumnaLibros (que pinta cada TarjetaLibro)
//   Los hijos avisan con output() y esta página se lo pasa al servicio de libros.
@Component({
  selector: 'app-estanteria',
  imports: [BuscadorLibros, FormularioLibro, ColumnaLibros],
  templateUrl: './estanteria.html',
  styleUrl: './estanteria.css',
})
export class Estanteria {
  // inject(): Angular nos da el servicio con los libros (el mismo en toda la aplicación).
  protected readonly datos = inject(LibrosService);

  readonly libros = this.datos.libros;
  readonly busqueda = signal('');

  // Valores derivados (se recalculan solos).
  readonly librosVisibles = computed(() => {
    const texto = normalizar(this.busqueda());
    return this.libros().filter(
      (l) => texto === '' || normalizar(l.titulo).includes(texto) || normalizar(l.autor).includes(texto),
    );
  });

  // Una entrada por balda (Por leer, Leyendo, Leído) con sus libros ya filtrados.
  // Al ser computed, solo se recalcula cuando cambian los libros o la búsqueda.
  readonly columnas = computed(() =>
    ESTADOS.map((estado) => ({
      ...estado,
      libros: this.librosVisibles().filter((l) => l.estado === estado.id),
    })),
  );
}