import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-buscador-libros',
  templateUrl: './buscador-libros.html',
  styleUrl: './buscador-libros.css',
})
export class BuscadorLibros {
  // El padre le pasa el texto y el hijo le avisa cuando cambia.
  readonly texto = input('');
  readonly textoChange = output<string>();

  alEscribir(evento: Event): void {
    this.textoChange.emit((evento.target as HTMLInputElement).value);
  }
}
