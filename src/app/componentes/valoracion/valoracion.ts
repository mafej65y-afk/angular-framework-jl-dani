import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-valoracion',
  templateUrl: './valoracion.html',
  styleUrl: './valoracion.css',
})
export class Valoracion {
  readonly valor = input.required<number>();
  readonly titulo = input.required<string>();
  readonly valorar = output<number>();

  readonly estrellas = [1, 2, 3, 4, 5];

  elegir(n: number): void {
    // Pulsar la misma estrella otra vez quita la valoración
    this.valorar.emit(n === this.valor() ? 0 : n);
  }
}
