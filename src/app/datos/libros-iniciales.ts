import { Libro } from '../modelos/libro';

// Libros de ejemplo para la primera vez que se abre la aplicación.
export const LIBROS_INICIALES: Libro[] = [
  { id: 'l1', titulo: 'Nada', autor: 'Carmen Laforet', paginas: 304, estado: 'leido', valoracion: 5 },
  { id: 'l2', titulo: 'Patria', autor: 'Fernando Aramburu', paginas: 648, estado: 'leyendo', valoracion: 0 },
  { id: 'l3', titulo: 'Eloquent JavaScript', autor: 'Marijn Haverbeke', paginas: 456, estado: 'leyendo', valoracion: 0 },
  { id: 'l4', titulo: 'La sombra del viento', autor: 'Carlos Ruiz Zafón', paginas: 576, estado: 'leido', valoracion: 4 },
  { id: 'l5', titulo: 'Cien años de soledad', autor: 'Gabriel García Márquez', paginas: 496, estado: 'por-leer', valoracion: 0 },
  { id: 'l6', titulo: 'Clean Code', autor: 'Robert C. Martin', paginas: 464, estado: 'por-leer', valoracion: 0 },
  { id: 'l7', titulo: 'El nombre del viento', autor: 'Patrick Rothfuss', paginas: 880, estado: 'por-leer', valoracion: 0 },
  { id: 'l8', titulo: 'El alquimista', autor: 'Paulo Coelho', paginas: 208, estado: 'leido', valoracion: 4 },
];
