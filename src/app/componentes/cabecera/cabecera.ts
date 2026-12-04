import { Component, computed, input } from '@angular/core';
import { Libro } from '../../modelos/libro';

@Component({
  selector: 'app-cabecera',
  templateUrl: './cabecera.html',
  styleUrl: './cabecera.css',
})
export class Cabecera {
  // input(): dato que llega del componente padre (padre → hijo).
  readonly libros = input.required<Libro[]>();

  readonly porLeer = computed(() => this.libros().filter((l) => l.estado === 'por-leer').length);
  readonly leyendo = computed(() => this.libros().filter((l) => l.estado === 'leyendo').length);
  readonly leidos = computed(() => this.libros().filter((l) => l.estado === 'leido').length);

  // Media solo de los libros valorados; toFixed(1) deja un decimal y se cambia el punto por coma.
  readonly mediaValoracion = computed(() => {
    const valorados = this.libros().filter((l) => l.valoracion > 0);
    if (valorados.length === 0) return null;
    const suma = valorados.reduce((acc, l) => acc + l.valoracion, 0);
    return (suma / valorados.length).toFixed(1).replace('.', ',');
  });
}
