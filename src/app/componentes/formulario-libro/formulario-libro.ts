import { Component, inject, input, output, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ESTADOS, EstadoLectura, Libro } from '../../modelos/libro';

@Component({
  selector: 'app-formulario-libro',
  imports: [ReactiveFormsModule],
  templateUrl: './formulario-libro.html',
  styleUrl: './formulario-libro.css',
})
export class FormularioLibro {
  // Con valor inicial []: el validador se ejecuta al crear el formulario, antes de que llegue el input.
  readonly titulosExistentes = input<string[]>([]);
  readonly anadir = output<Libro>();

  readonly estados = ESTADOS;
  readonly mensaje = signal('');

  // Validador propio: comprueba que el título no esté ya en la estantería.
  private readonly tituloNoRepetido = (control: AbstractControl): ValidationErrors | null => {
    const valor = String(control.value ?? '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
    return this.titulosExistentes().includes(valor) ? { repetido: true } : null;
  };

  // Formulario reactivo: cada campo es un FormControl con sus validadores.
  readonly formulario = inject(FormBuilder).nonNullable.group({
    titulo: ['', [Validators.required, Validators.minLength(2), this.tituloNoRepetido]],
    autor: ['', [Validators.required, Validators.minLength(3)]],
    paginas: [null as number | null, [Validators.required, Validators.min(1), Validators.max(5000)]],
    estado: ['por-leer' as EstadoLectura],
  });

  // Devuelve true si hay que enseñar el error de un campo (solo si ya se ha tocado).
  mostrarError(campo: 'titulo' | 'autor' | 'paginas'): boolean {
    const control = this.formulario.controls[campo];
    return control.invalid && (control.touched || control.dirty);
  }

  guardar(): void {
    if (this.formulario.invalid) {
      // Marca todo como tocado para que se vean todos los errores a la vez.
      this.formulario.markAllAsTouched();
      return;
    }

    // getRawValue() devuelve todos los campos del formulario en un objeto.
    const datos = this.formulario.getRawValue();
    this.anadir.emit({
      id: 'l-' + Date.now(),
      titulo: datos.titulo.trim(),
      autor: datos.autor.trim(),
      paginas: Math.round(datos.paginas ?? 0),
      estado: datos.estado,
      valoracion: 0,
    });

    this.mensaje.set(`«${datos.titulo.trim()}» está en tu estantería.`);
    this.formulario.reset();
  }
}
