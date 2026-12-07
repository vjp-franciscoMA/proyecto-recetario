# Mi recetario

## ¿Qué hará la aplicación?

La aplicación permite gestionar un recetario de cocina.

Podemos guardar y consultar diferentes recetas con sus datos principales. También podemos buscar recetas, ordenarlas, consultar estadísticas y añadir nuevas recetas mediante un formulario.

Las funciones se ejecutan en JavaScript y los resultados se muestran tanto en la página web como en la consola del navegador.

## Campos de cada receta

Cada receta tendrá los siguientes campos:

- ID
- Nombre
- Categoría
- Tiempo de preparación
- Dificultad
- Raciones
- Fecha de la última vez

## Trabajo realizado en el Sprint 0

Durante este sprint hemos realizado las siguientes tareas:

- Crear los datos de ejemplo de las recetas.
- Mostrar las recetas con `console.table()`.
- Listar todas las recetas.
- Filtrar recetas según su dificultad y tiempo de preparación.
- Contar las recetas de cada categoría usando `switch`.
- Buscar recetas por texto sin distinguir entre mayúsculas y minúsculas.
- Añadir recetas asignándoles un ID automáticamente.
- Eliminar recetas mediante su ID.
- Calcular estadísticas, como el tiempo total, la media y la receta que más tarda.
- Realizar pruebas para comprobar el funcionamiento de las funciones.

## Trabajo realizado en el Sprint 1

Durante este sprint hemos ampliado la aplicación para que las recetas se puedan consultar y gestionar desde una página web.

Hemos realizado las siguientes tareas:

- Crear la estructura de la página web con HTML.
- Aplicar estilos CSS para organizar y dar formato a las tarjetas de recetas.
- Mostrar las recetas en la página mediante tarjetas creadas con JavaScript y el DOM.
- Mostrar estadísticas del recetario.
- Incorporar un buscador que permite encontrar recetas por su nombre sin distinguir entre mayúsculas y minúsculas.
- Ordenar las recetas alfabéticamente, por tiempo de preparación y por fecha, de más recientes a más antiguas.
- Actualizar el listado de recetas cuando realizamos una búsqueda o cambiamos el criterio de ordenación.
- Mostrar un resumen con el número de recetas que aparecen y el total de recetas disponibles.
- Guardar mediante cookies el último criterio de ordenación seleccionado y recuperarlo al volver a abrir la aplicación.
- Crear funciones para trabajar con fechas y mostrarlas en un formato legible.
- Destacar visualmente las recetas cuya fecha de última vez está dentro de los últimos 30 días.
- Añadir un formulario para incorporar nuevas recetas.
- Validar el nombre de las recetas mediante una expresión regular que permite entre 2 y 50 letras y espacios.
- Comprobar que el tiempo, las raciones y la fecha estén correctamente indicados.
- Asignar automáticamente un nuevo ID a cada receta añadida.
- Actualizar el listado y las estadísticas después de añadir una receta.

## Trabajo realizado en el Sprint 2

Durante este sprint hemos reorganizado el código del proyecto y añadido nuevas funcionalidades utilizando módulos, clases, métodos de array y datos externos.

Hemos realizado las siguientes tareas:

- Dividir el código JavaScript en diferentes módulos, utilizando `export` e `import`.
- Cargar únicamente el módulo `interfaz.js` desde el HTML mediante `type="module"`.
- Crear la clase `Receta` para representar cada receta del recetario.
- Añadir un constructor que recibe un objeto con los datos de cada receta.
- Incorporar un getter y un setter para el tiempo de preparación, validando que sea un número mayor que cero.
- Añadir los métodos `tiempoTexto()`, `descripcion()` y `esReciente()` para trabajar con los datos de cada receta.
- Crear la clase `Recetario` para gestionar la colección de recetas.
- Incorporar métodos para añadir, eliminar, buscar y listar recetas.
- Utilizar el método estático `desdeDatos()` para crear las instancias de `Receta` a partir de los datos recibidos.
- Documentar las clases y sus métodos mediante comentarios JSDoc.
- Calcular las estadísticas utilizando los métodos `map()`, `filter()` y `reduce()`, evitando los bucles `for` en estos cálculos.
- Mostrar en la página un panel con el tiempo total, el tiempo medio y el número de recetas fáciles.
- Trasladar los datos iniciales a un fichero JSON.
- Cargar las recetas mediante `fetch()` y utilizar `async/await` y `try/catch` para controlar la carga.
- Mostrar un aviso de carga mientras esperamos los datos y un mensaje de error si no se pueden cargar.
- Mantener las funcionalidades del Sprint 1, como el buscador, la ordenación, las cookies, el formulario y las estadísticas.

## Estructura del proyecto

La estructura principal del proyecto es:

```text
proyecto-recetario/
│
├── css/
│   └── estilos.css
│
├── datos/
│   └── recetas.json
│
├── js/
│   ├── interfaz.js
│   ├── logica.js
│   ├── receta.js
│   └── recetario.js
│
├── index.html
└── README.md
```

### ¿Qué contiene cada archivo?

**index.html**

Contiene la estructura HTML de la página, los controles del buscador, los botones de ordenación, el formulario y los espacios donde se muestran las recetas y las estadísticas. También carga el módulo `js/interfaz.js`.

**css/estilos.css**

Contiene los estilos CSS utilizados para dar formato a la página, las tarjetas de recetas, el formulario y los diferentes elementos de la aplicación.

**js/interfaz.js**

Contiene todo lo relacionado con la página: seleccionar elementos del DOM, crear y mostrar las tarjetas, escuchar los eventos, gestionar el buscador, la ordenación, las cookies y el formulario.

También se encarga de cargar los datos del fichero JSON mediante `fetch()` y de mostrar los avisos de carga y error.

**js/logica.js**

Contiene las funciones reutilizables que trabajan con los datos sin modificar directamente la página.

Incluye funciones para buscar, añadir y ordenar recetas, trabajar con fechas y validar los nombres, además de las constantes utilizadas por el proyecto.

**js/receta.js**

Contiene la clase `Receta`, que representa cada receta mediante sus propiedades y métodos.

Incluye el constructor, el getter y setter del tiempo de preparación, el método `tiempoTexto`, el método `descripcion` y el método `esReciente`.

**js/recetario.js**

Contiene la clase `Recetario`, que gestiona la colección de instancias de `Receta`.

Incluye el método estático `desdeDatos()`, el getter `total` y los métodos `listar()`, `anadir()`, `eliminar()`, `buscar()` y `estadisticas()`.

**datos/recetas.json**

Contiene los datos iniciales de las nueve recetas en formato JSON. Estos datos se cargan al abrir la página mediante `fetch()`.

## ¿Cómo se ejecuta?

1. Descargar o clonar el repositorio.
2. Abrir el proyecto con Visual Studio Code.
3. Ejecutar el archivo `index.html` mediante Live Server.
4. Utilizar el buscador, los botones de ordenación y el formulario para gestionar las recetas.
5. Abrir las herramientas de desarrollador del navegador con `F12` para consultar la consola y comprobar las peticiones del fichero JSON en la pestaña Network.

Es necesario utilizar Live Server para que los módulos JavaScript y la carga del fichero JSON funcionen correctamente.

## Consideraciones sobre los datos

Los datos iniciales de las recetas se encuentran en `datos/recetas.json` y se cargan mediante `fetch()` cuando se abre la página.

El último criterio de ordenación seleccionado se guarda mediante una cookie durante 30 días, por lo que se mantiene al volver a abrir la aplicación.

Las recetas añadidas mediante el formulario se guardan en la colección que gestiona la clase `Recetario` mientras la página está abierta. Actualmente, no se almacenan de forma permanente, por lo que al recargar la página vuelven a aparecer las recetas iniciales del fichero JSON.

## Reparto del trabajo

El proyecto se ha realizado en pareja entre Francisco Montero Acosta y Enrique Montero Acosta.

### Francisco Montero Acosta

**Sprint 0:**

- Creación de la estructura inicial del proyecto.
- Desarrollo de la función `listarTodas()`.
- Desarrollo de la función `filtrar()`.
- Desarrollo de la función `listar()`.
- Desarrollo de la función `anadir()`.
- Realización de pruebas y modificaciones del código.
- Actualización de la documentación del proyecto mediante el README.

**Sprint 1:**

- Desarrollo de la función `pintar()` para mostrar las recetas en la página.
- Desarrollo de los estilos CSS para organizar y presentar las tarjetas.
- Desarrollo de la función `ordenar()` para ordenar las recetas por nombre y tiempo.
- Incorporación del evento del buscador.
- Integración del buscador y los controles de ordenación en la página.
- Modificación de la función `actualizar()` para refrescar los resultados.
- Implementación de las cookies para guardar y recuperar el último criterio de ordenación.
- Desarrollo de la validación del nombre de las recetas mediante expresiones regulares.
- Incorporación del formulario para añadir nuevas recetas y actualización del listado y las estadísticas.

**Sprint 2:**

- Creación de los archivos JavaScript y organización del proyecto en módulos.
- Incorporación de `export` e `import` para comunicar los módulos.
- Renombrado del array inicial de recetas.
- Creación de la colección de instancias de la clase `Receta`.
- Participación en la creación de la clase gestora y su integración con la interfaz.
- Incorporación del método estático `desdeDatos()`.
- Corrección del funcionamiento de las cookies.
- Desarrollo del método `estadisticas()` y actualización de las estadísticas.
- Creación del fichero `datos/recetas.json`.
- Comprobación de que la página no se rompa mientras espera la carga de los datos.
- Incorporación de la carga de datos con `async/await`.

### Enrique Montero Acosta

**Sprint 0:**

- Participación en la creación de los datos de ejemplo.
- Desarrollo de la función `contarPorCategoria()`.
- Desarrollo de la función `buscarPorTexto()`.
- Desarrollo de la función `eliminarPorId()`.
- Desarrollo de la función `estadisticas()`.
- Realización de pruebas y modificaciones del código.

**Sprint 1:**

- Desarrollo de la estructura HTML de la página mediante `index.html`.
- Desarrollo de la función `crearTarjeta()` para generar las tarjetas de las recetas.
- Desarrollo inicial de la función `actualizar()` para gestionar la actualización del listado.
- Desarrollo de la función `pintarResumen()` para mostrar el número de recetas disponibles y las que aparecen en pantalla.
- Incorporación de los eventos de los botones de ordenación.
- Desarrollo y adaptación de las estadísticas para mostrarlas en la página.
- Incorporación de las funciones para trabajar con fechas: `crearFecha()`, `fechaLegible()` y `diasDesde()`.
- Adaptación de las fechas de las recetas al formato `AAAA-MM-DD`.
- Incorporación de la fecha a las tarjetas y destacado visual de las recetas recientes.
- Modificación de la función de ordenación para ordenar las recetas por fecha, de más recientes a más antiguas.

**Sprint 2:**

- Separación del código en los módulos de datos, lógica e interfaz.
- Incorporación de `type="module"` para cargar la interfaz.
- Creación de la clase `Receta` con su constructor y validación del tiempo mediante un setter.
- Adaptación de las tarjetas para utilizar los métodos de la clase `Receta`.
- Incorporación del método `esReciente()`.
- Documentación de las clases y sus métodos mediante JSDoc.
- Desarrollo del panel de estadísticas en la página.
- Sustitución de los bucles en los cálculos de estadísticas por métodos de array y limpieza de la lógica.
- Incorporación de la carga del fichero JSON mediante `fetch()`.
- Creación del aviso para mostrar el estado de la carga de los datos.

Hemos repartido las tareas durante las distintas sesiones del proyecto. Los commits del Sprint 2 aparecen a nombre de los dos integrantes y reflejan el trabajo realizado por cada uno. Además, hemos colaborado durante el desarrollo, ayudándonos y realizando pruebas y revisiones conjuntamente.

## Uso de la inteligencia artificial

Hemos utilizado ChatGPT como ayuda para revisar el código, resolver dudas, comprobar que cumplía los requisitos de las actividades y preparar la documentación del proyecto.