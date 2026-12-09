# Mi Estantería · Angular

Trabajo por parejas de **Desarrollo Web en Entorno Cliente** (2.º DAW, Centro Aria). Es una de las tres webs del trabajo «Una web, tres frameworks».

**Pareja:** José Luis Martínez Fernández y Daniel López Cañete

**Tema:** gestor de lecturas. Organiza los libros en tres baldas («Por leer», «Leyendo» y «Leído») y permite valorar los que ya has terminado.

![Captura de la aplicación en escritorio](docs/captura-escritorio.png)

## Qué hace

- Estantería con tres columnas según el estado de cada libro.
- Cada tarjeta tiene tres botones para cambiar el estado del libro.
- Valoración de 1 a 5 estrellas, solo en los libros leídos. Si un libro vuelve a «Por leer» o «Leyendo», pierde la valoración.
- Buscador por título o autor, sin distinguir tildes.
- Cabecera con el número de libros de cada estado y la valoración media.
- Formulario reactivo para añadir libros con validación visible: título obligatorio y no repetido, autor de al menos 3 letras y páginas entre 1 y 5000.
- Mensaje cuando la búsqueda no encuentra nada y «Nada por aquí todavía» en las columnas vacías.
- Los libros se guardan en `localStorage` y siguen ahí al recargar.
- Ficha de cada libro con sus datos, la valoración y unas notas personales que también se guardan.

## Páginas (router de Angular)

| Dirección | Página |
|-----------|--------|
| `/` | Estantería: buscador, baldas y formulario (`paginas/estanteria/`) |
| `/libro/:id` | Ficha del libro con notas (`paginas/detalle-libro/`) |
| Cualquier otra | Vuelve a `/` |

Las rutas están en `app.routes.ts`. `withComponentInputBinding()` (en `app.config.ts`) pasa el `:id` de la dirección a la ficha como un `input()`. Los libros están en el servicio `LibrosService` (`servicios/libros.ts`), que comparten las dos páginas.

![Ficha de un libro con notas](docs/captura-ficha.png)

## Diseño y accesibilidad

- Diseño propio adaptado a móvil, tableta y escritorio (probado a 390, 768, 1024 y 1280 px de ancho).
- En móvil y tableta, la estantería sale primero y el botón «+ Añadir libro» de la cabecera lleva al formulario.
- Botones de al menos 40–44 px de alto para pulsarlos con el dedo.
- Foco visible del color de la web al navegar con el teclado (Tab).
- Si el sistema pide «reducir movimiento», se desactivan las animaciones.

## Cómo arrancarla

Requisitos: Node.js 22.22 o superior (o 24 LTS) y npm. No hace falta instalar Angular CLI de forma global.

```bash
git clone https://github.com/mafej65y-afk/angular-framework-jl-dani.git
cd angular-framework-jl-dani
npm install
npm start
```

`npm start` ejecuta `ng serve`. También funciona `npm run dev`, que lanza el mismo comando, y `npx ng serve`. Abre http://localhost:4200.

Para generar la versión de producción: `npm run build`.

## Estructura

```
src/app/
├── app.ts / app.html / app.css      # Componente raíz: cabecera, <router-outlet> y pie
├── app.routes.ts                    # Rutas / y /libro/:id
├── servicios/libros.ts              # LibrosService: signal de libros y localStorage
├── paginas/
│   ├── estanteria/                  # Página principal: computed por balda
│   └── detalle-libro/               # Ficha de un libro con notas
├── modelos/libro.ts                 # Tipos Libro y EstadoLectura
├── datos/libros-iniciales.ts        # Libros de ejemplo
└── componentes/
    ├── cabecera/                    # Contadores por estado y media (input + computed)
    ├── buscador-libros/             # Campo de búsqueda (input + output)
    ├── formulario-libro/            # Formulario reactivo con validadores
    ├── columna-libros/              # @for con track y @empty
    ├── tarjeta-libro/               # Un libro; emite cambiarEstado, valorar y borrar
    └── valoracion/                  # Estrellas; emite la valoración elegida
```

## Dónde se cumple cada requisito

| # | Requisito | Dónde |
|---|-----------|-------|
| 1 | 4 o más componentes propios | `src/app/componentes/` (6 componentes, cada uno con su `.ts`, `.html` y `.css`) |
| 2 | Padre → hijo | `ColumnaLibros` pasa cada `libro` a `TarjetaLibro` con `input.required<Libro>()` |
| 3 | Hijo → padre | `TarjetaLibro` emite `cambiarEstado`, `valorar` y `borrar` con `output()`; `FormularioLibro` emite `anadir` |
| 4 | Estado visible | `signal<Libro[]>` en `LibrosService` → contadores de la cabecera, columnas y ficha |
| 5 | Lista con clave única | `@for (libro of libros(); track libro.id)` |
| 6 | Formulario controlado y validación | `FormularioLibro` con `ReactiveFormsModule`, `Validators` y un validador propio de títulos repetidos |
| 7 | Contenido condicional | `@if` / `@else` (sin resultados, valoración solo en leídos) y `@empty` en columnas vacías |
| 8 | Persistencia | `localStorage` con `effect()` en `LibrosService` |
| 9 | Estilos propios | `src/styles.css` y un `.css` por componente, sin la plantilla de Angular CLI |

## En móvil

<img src="docs/captura-movil.png" alt="Captura de la aplicación en móvil" width="300">
