# Clon visual de Instagram con React + Vite

Este proyecto es una maqueta frontend inspirada en la interfaz mobile de Instagram. Esta construido con React, Vite, React Router, Tailwind CSS y `lucide-react` para los iconos.

La aplicacion no consume una API real: toda la informacion visible se carga desde `src/data/mockData.js`. Eso hace que el proyecto sea ideal para practicar componentes, props, rutas, maquetacion y organizacion de una app React pequena.

## Que hace la aplicacion

- Muestra un feed principal con historias y publicaciones.
- Incluye una vista de busqueda con sugerencias y galeria.
- Incluye una vista de perfil con bio, metricas, destacados y publicaciones.
- Mantiene una barra superior y una barra inferior fijas entre rutas.

## Tecnologias usadas

- React 19
- Vite 6
- React Router DOM
- Tailwind CSS
- Lucide React

## Estructura del proyecto

```text
src/
  componentes/
    Menu.jsx
    Post.jsx
    Stories.jsx
    TopNav.jsx
  data/
    mockData.js
  Page/
    Home.jsx
    Perfil.jsx
    Search.jsx
  router/
    AppRouter.jsx
  App.jsx
  main.jsx
```

## Explicacion por archivo

### `src/main.jsx`

Es el punto de entrada de la aplicacion. React busca el elemento `#root` del `index.html` y monta ahi el componente principal `App`.

### `src/App.jsx`

Actua como contenedor raiz. Su responsabilidad es muy pequena: cargar estilos globales y renderizar el sistema de rutas.

### `src/router/AppRouter.jsx`

Define la navegacion usando `BrowserRouter`, `Routes` y `Route`.

Tambien construye el layout general de la app:

- `TopNav` siempre arriba.
- `Menu` siempre abajo.
- El contenido central cambia segun la ruta.

Rutas actuales:

- `/` -> `Home`
- `/search` -> `Search`
- `/profile` -> `Perfil`

## Paginas

### `src/Page/Home.jsx`

Renderiza la pantalla principal.

- Muestra las historias con el componente `Stories`.
- Recorre el arreglo `posts` con `.map()`.
- Por cada elemento crea un componente `Post`.

Este patron es importante: la vista no contiene los datos escritos a mano, sino que los recibe desde `mockData.js` y los transforma en interfaz.

### `src/Page/Search.jsx`

Representa la pantalla de exploracion.

- Tiene un input de busqueda solo visual.
- Muestra personas sugeridas desde `discoverPeople`.
- Muestra una galeria desde `discoverGallery`.

Todavia no existe logica de estado ni filtrado real. Todo es estatico y se usa para maquetar.

### `src/Page/Perfil.jsx`

Construye la pantalla del perfil del usuario.

- Lee los datos del objeto `profile`.
- Muestra avatar, nombre, bio y estadisticas.
- Recorre `profile.highlights` para pintar los destacados.
- Reutiliza imagenes del arreglo `posts` para la cuadricula final.

## Componentes reutilizables

### `src/componentes/TopNav.jsx`

Es la cabecera superior. Su objetivo es mostrar acciones rapidas como camara, IGTV y mensajes.

### `src/componentes/Menu.jsx`

Es la barra de navegacion inferior.

- Usa `NavLink` para detectar la ruta activa.
- Cambia automaticamente el color del icono activo.
- Navega entre `Home`, `Search` y `Perfil`.

### `src/componentes/Stories.jsx`

Recibe una prop llamada `items`.

Cada item representa una historia y puede tener propiedades como:

- `hasUnseen`: muestra el borde degradado.
- `isUser`: muestra el boton `+`.
- `isLive`: muestra la etiqueta `Live`.

Este componente es un buen ejemplo de renderizado condicional en React.

### `src/componentes/Post.jsx`

Recibe una prop `post` con toda la informacion de una publicacion.

Muestra:

- Avatar y nombre del usuario.
- Verificacion y ubicacion.
- Imagen principal.
- Acciones del post.
- Likes, caption, comentarios y tiempo.

Tambien usa renderizado condicional para:

- Mostrar la insignia de verificado.
- Mostrar el contador de carrusel.
- Mostrar los puntos de paginacion cuando `imageCount > 1`.

## Fuente de datos

### `src/data/mockData.js`

Centraliza todos los datos simulados de la aplicacion:

- `stories`
- `posts`
- `discoverPeople`
- `discoverGallery`
- `profile`

Separar los datos de los componentes ayuda a:

- Mantener el codigo mas ordenado.
- Reutilizar informacion en varias vistas.
- Cambiar la interfaz sin tocar la estructura del componente.
- Facilitar una futura conexion con backend.

## Flujo general de renderizado

1. `main.jsx` monta `App`.
2. `App` carga `AppRouter`.
3. `AppRouter` define el layout fijo y decide que pagina mostrar.
4. Cada pagina consume datos de `mockData.js`.
5. Los componentes reutilizables reciben props y pintan la interfaz.

## Conceptos de React que aparecen en este proyecto

- Componentes funcionales.
- Props.
- Renderizado de listas con `.map()`.
- Renderizado condicional con `&&`.
- Enrutamiento con `react-router-dom`.
- Separacion entre datos, vistas y layout.

## Como ejecutar el proyecto

```bash
npm install
npm run dev
```

Para generar la version de produccion:

```bash
npm run build
```

## Ideas para mejorarlo

- Conectar el buscador a un estado real con `useState`.
- Hacer interactivos los botones de like, guardar y seguir.
- Consumir datos desde una API o Firebase.
- Separar tipos o interfaces de datos.
- Agregar estado global si la app crece.

## Resumen

La app esta organizada de forma sencilla:

- `router` controla la navegacion.
- `Page` define las pantallas.
- `componentes` encapsula piezas reutilizables.
- `data` guarda los datos simulados.

Si quieres seguir escalando este proyecto, el siguiente paso natural seria reemplazar `mockData.js` por datos dinamicos y agregar estado para que las acciones de la interfaz dejen de ser solo visuales.
