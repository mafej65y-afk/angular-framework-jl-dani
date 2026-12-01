import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { LIBROS_INICIALES } from './datos/libros-iniciales';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('crea la aplicación', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('pinta las tres columnas con los libros de ejemplo', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelectorAll('app-columna-libros').length).toBe(3);
    expect(el.querySelectorAll('app-tarjeta-libro').length).toBe(LIBROS_INICIALES.length);
  });
});
