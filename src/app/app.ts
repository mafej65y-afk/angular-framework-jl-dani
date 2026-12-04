import { Component, computed, effect, signal } from '@angular/core';
import { Cabecera } from './componentes/cabecera/cabecera';
import { BuscadorLibros } from './componentes/buscador-libros/buscador-libros';
import { FormularioLibro } from './componentes/formulario-libro/formulario-libro';
import { ColumnaLibros } from './componentes/columna-libros/columna-libros';
import { ESTADOS, EstadoLectura, Libro } from './modelos/libro';
import { LIBROS_INICIALES } from './datos/libros-iniciales';

const CLAVE = 'estanteria.libros';

// Lee los libros guardados. Si es la primera vez o el JSON está roto, usa los de ejemplo.
function leerLibros(): Libro[] {
  try {
    const texto = localStorage.getItem(CLAVE);
    return texto ? (JSON.parse(texto) as Libro[]) : LIBROS_INICIALES;
  } catch {
    return LIBROS_INICIALES;
  }
}

// Quita tildes y pasa a minúsculas para comparar textos.
function normalizar(texto: string): string {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

// Componente raíz. Guarda los libros (estado) con signals y los reparte a los hijos:
//   App ──input──▶ Cabecera, FormularioLibro, BuscadorLibros, ColumnaLibros (que pinta cada TarjetaLibro)
//   Los hijos avisan con output(): anadir, textoChange, cambiarEstado, valorar y borrar.
// @Component une la clase con su HTML y su CSS; imports son los componentes hijos que usa la plantilla.
@Component({
  selector: 'app-root',
  imports: [Cabecera, BuscadorLibros, FormularioLibro, ColumnaLibros],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // Estado con signals: al cambiar con set/update, Angular actualiza la vista.
  readonly libros = signal<Libro[]>(leerLibros());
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

  // Métodos que se ejecutan cuando un hijo emite un evento (hijo → padre).
  anadirLibro(libro: Libro): void {
    this.libros.update((actuales) => [libro, ...actuales]);
  }
  cambiarEstado(cambio: { id: string; estado: EstadoLectura }): void {
    // No se modifica el libro: se crea una copia con {...l} para que la signal note el cambio.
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

  borrar(id: string): void {
    this.libros.update((actuales) => actuales.filter((l) => l.id !== id));
  }
}
