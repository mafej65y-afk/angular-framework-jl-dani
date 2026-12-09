import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { LIBROS_INICIALES } from './datos/libros-iniciales';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    // Las pruebas usan las mismas rutas que la web
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())],
    }).compileComponents();
  });

  it('crea la aplicación', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('pinta las tres columnas con los libros de ejemplo', async () => {
    const harness = await RouterTestingHarness.create('/');
    const el = harness.routeNativeElement as HTMLElement;
    expect(el.querySelectorAll('app-columna-libros').length).toBe(3);
    expect(el.querySelectorAll('app-tarjeta-libro').length).toBe(LIBROS_INICIALES.length);
  });

  it('abre la ficha de un libro desde su dirección', async () => {
    const libro = LIBROS_INICIALES[0];
    const harness = await RouterTestingHarness.create(`/libro/${libro.id}`);
    const el = harness.routeNativeElement as HTMLElement;
    expect(el.querySelector('h2')?.textContent).toContain(libro.titulo);
  });
});