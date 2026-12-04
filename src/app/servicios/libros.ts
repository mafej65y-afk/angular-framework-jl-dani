import { Injectable, computed, effect, signal } from '@angular/core';
import { EstadoLectura, Libro } from '../modelos/libro';
import { LIBROS_INICIALES } from '../datos/libros-iniciales';

const CLAVE = 'estanteria.libros';

// Lee los libros guardados; si es la primera vez o el JSON está roto, usa los de ejemplo.
function leerLibros(): Libro[] {
  try {
    const texto = localStorage.getItem(CLAVE);
    return texto ? (JSON.parse(texto) as Libro[]) : LIBROS_INICIALES;
  } catch {
    return LIBROS_INICIALES;
  }
}

// Quita tildes y pasa a minúsculas para comparar textos.
export function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

// Servicio con los libros de la estantería. providedIn: 'root' hace que haya uno solo
// para toda la aplicación, así la estantería y la ficha de cada libro comparten los mismos datos.
@Injectable({ providedIn: 'root' })
export class LibrosService {
  // Estado con signals: al cambiar con set/update, Angular actualiza la vista.
  readonly libros = signal<Libro[]>(leerLibros());

  readonly titulosExistentes = computed(() => this.libros().map((l) => normalizar(l.titulo)));

  constructor() {
    // effect: cada vez que cambia la lista de libros, se guarda en localStorage.
    effect(() => {
      try {
        localStorage.setItem(CLAVE, JSON.stringify(this.libros()));
      } catch {
        // Si no se puede guardar, la app sigue funcionando en memoria.
      }
    });
  }

  buscar(id: string): Libro | undefined {
    return this.libros().find((l) => l.id === id);
  }

  anadir(libro: Libro): void {
    this.libros.update((actuales) => [libro, ...actuales]);
  }

  cambiarEstado(cambio: { id: string; estado: EstadoLectura }): void {
    this.libros.update((actuales) =>
      actuales.map((l) =>
        l.id === cambio.id
          ? // Si deja de estar "leído", se quita la valoración
            { ...l, estado: cambio.estado, valoracion: cambio.estado === 'leido' ? l.valoracion : 0 }
          : l,
      ),
    );
  }

  valorar(cambio: { id: string; valoracion: number }): void {
    this.libros.update((actuales) =>
      actuales.map((l) => (l.id === cambio.id ? { ...l, valoracion: cambio.valoracion } : l)),
    );
  }

  guardarNotas(id: string, notas: string): void {
    this.libros.update((actuales) => actuales.map((l) => (l.id === id ? { ...l, notas } : l)));
  }

  borrar(id: string): void {
    this.libros.update((actuales) => actuales.filter((l) => l.id !== id));
  }
}