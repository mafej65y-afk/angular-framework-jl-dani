import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Libro } from '../../modelos/libro';

@Component({
  selector: 'app-cabecera',
  imports: [RouterLink],
  templateUrl: './cabecera.html',
  styleUrl: './cabecera.css',
})
export class Cabecera {
  // input(): dato que llega del componente padre (padre → hijo).
  readonly libros = input.required<Libro[]>();
  // Si se ve el botón «+ Añadir libro»: App lo pone a false fuera de la portada, donde no hay formulario.
  readonly conAccion = input(true);

  readonly porLeer = computed(() => this.libros().filter((l) => l.estado === 'por-leer').length);
  readonly leyendo = computed(() => this.libros().filter((l) => l.estado === 'leyendo').length);
  readonly leidos = computed(() => this.libros().filter((l) => l.estado === 'leido').length);

  readonly mediaValoracion = computed(() => {
    const valorados = this.libros().filter((l) => l.valoracion > 0);
    if (valorados.length === 0) return null;
    const suma = valorados.reduce((acc, l) => acc + l.valoracion, 0);
    return (suma / valorados.length).toFixed(1).replace('.', ',');
  });
}