// Tipos de datos de la aplicación.
export type EstadoLectura = 'por-leer' | 'leyendo' | 'leido';

export interface Libro {
  id: string;
  titulo: string;
  autor: string;
  paginas: number;
  estado: EstadoLectura;
  valoracion: number; // 0 = sin valorar, de 1 a 5 estrellas
  notas?: string; // opcional: lo que se escribe en la ficha del libro
}

export const ESTADOS: { id: EstadoLectura; nombre: string }[] = [
  { id: 'por-leer', nombre: 'Por leer' },
  { id: 'leyendo', nombre: 'Leyendo' },
  { id: 'leido', nombre: 'Leído' },
];