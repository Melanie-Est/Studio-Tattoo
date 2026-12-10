# Black Amethyst Tattoo Studio

Proyecto académico de una página web interactiva para un estudio de tatuajes ficticio. Permite explorar una galería de diseños y calcular un presupuesto estimativo mediante un cotizador realizado con HTML, CSS y JavaScript.

## Tecnologías utilizadas

- HTML5 para la estructura y los formularios.
- CSS3 para la identidad visual y el diseño adaptable.
- JavaScript puro para las validaciones, los cálculos y la actualización dinámica del contenido.
- Imágenes externas de referencia y algunas ilustraciones SVG locales como respaldo.

## Funcionalidades

- Galería con seis estilos de ejemplo: floral, ornamental, geométrico, animal, anime y tradicional.
- Cotización desde un diseño del catálogo o mediante una selección personalizada.
- Tres niveles de complejidad: bajo, intermedio y alto detalle.
- Restricción de tamaño según la complejidad: bajo detalle desde 3 cm, intermedio desde 6 cm y alto detalle desde 13 cm. El máximo es 20 cm. Las medidas se ingresan en intervalos de 0,5 cm.
- Opciones de color, zona del cuerpo, día del turno y anticipación.
- Cálculo del precio base, aplicación de recargos y presentación del desglose.
- Validaciones para impedir medidas vacías, no numéricas, negativas, fuera de rango o inferiores al mínimo requerido.
- Botón para limpiar el formulario y comenzar una nueva cotización.
- Diseño adaptable a pantallas de escritorio, tablets y celulares.
- Código JavaScript con nombres de variables y funciones en español y comentarios explicativos para facilitar el estudio.

## Cómo ejecutar el proyecto

1. Descargá o cloná el repositorio.
2. Conservá la estructura de carpetas, especialmente la carpeta `assets`.
3. Abrí el archivo `index.html` con un navegador web actualizado.
4. Para ver las fotografías de referencia, necesitás conexión a internet.
5. También podés abrir la carpeta en Visual Studio Code y utilizar una extensión de servidor local, como Live Server.

No requiere instalación de dependencias ni un servidor backend.

## Valores de ejemplo del cotizador

Los importes son ilustrativos y se pueden modificar en `script.js`.

| Complejidad | Precio base |
|---|---:|
| Bajo detalle | $20.000 |
| Detalle intermedio | $30.000 |
| Alto detalle | $45.000 |

Multiplicadores por tamaño:

- Pequeño (desde 3 cm y menor a 6 cm): ×1.
- Mediano (desde 6 cm y menor a 13 cm): ×1,5.
- Grande (desde 13 cm hasta 20 cm): ×2.

Recargos:

- A color: +20%.
- Zona intermedia: +5%.
- Zona delicada: +10%.
- Sábado o domingo: +15%.
- Turno urgente: +20%.

Los recargos se suman y se aplican sobre el precio base ajustado por tamaño. Los precios no representan una cotización comercial real.

## Imágenes de referencia y créditos

Las fotografías se utilizan temporalmente como ejemplos visuales para el proyecto académico. Pertenecen a sus respectivos autores y sitios; no son diseños propios de Black Amethyst. Antes de publicar comercialmente la página, reemplazalas por imágenes propias o verificá las condiciones de uso correspondientes.

- Portada / proceso de tatuado: [Franco Monsalvo en Pexels](https://www.pexels.com/photo/a-tattooist-at-work-20519298/). Pexels indica que la fotografía es de uso gratuito bajo su licencia.
- Floral: [Sincerely Media en Unsplash](https://unsplash.com/photos/black-and-white-floral-tattoo-AO17FV322ys). La página indica uso gratuito bajo la licencia de Unsplash.
- Ornamental / mandala: [Jon James Case en InkPpl](https://inkppl.com/en/user/jonjamescase).
- Geométrico: [Tattoo Inspired Apparel — Sacred Geometry Tattoos](https://tattooinspiredapparel.com/blogs/ideas/sacred-geometry-tattoos).
- Animal / zorro: [Christian Eisenhofer — portfolio](https://www.christianeisenhofer.com/).
- Anime: [Kreafolk — Sukuna Tattoo Ideas](https://kreafolk.com/blogs/inspirations/sukuna-tattoo), con créditos a los artistas originales indicados en esa publicación.
- Tradicional / daga y rosa: [Miguel Comin — Icon Tattoo Studio](https://www.icontattoostudio.com/miguel-comin).

Si una página externa cambia o bloquea la imagen, el HTML intenta mostrar una ilustración SVG local como respaldo. Las imágenes externas necesitan conexión a internet.

## Estructura de archivos

```text
black-amethyst-tattoo-studio/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── amethyst-mark.svg
    ├── floral.svg
    ├── ornamental.svg
    ├── geometric.svg
    ├── animal.svg
    ├── anime.svg
    └── traditional.svg
```

## Nota

Black Amethyst Tattoo Studio es una marca ficticia creada para fines académicos. El resultado del cotizador es orientativo y no sustituye la evaluación de un diseño real.
