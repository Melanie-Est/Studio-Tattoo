# Black Amethyst Tattoo Studio

**Art that stays. Identity that lasts.**

Black Amethyst Tattoo Studio combina una estética oscura y contemporánea con una propuesta centrada en el arte del tatuaje y la expresión personal. El sitio permite explorar diferentes estilos de tatuajes, conocer sus niveles de complejidad y calcular un presupuesto estimativo para diseños del catálogo o ideas personalizadas.

## Información del proyecto

- **Autor/a:** Melanie Estrella
- **Fecha de creación:** 1 de diciembre de 2026
- **Sitio:** Black Amethyst Tattoo Studio

## Servicios y funcionalidades

- **Galería de diseños:** referencias florales, ornamentales, geométricas, animales, anime y tradicionales.
- **Cotización desde el catálogo:** seleccioná un diseño y comenzá una cotización con sus características precargadas.
- **Diseños personalizados:** elegí el nivel de complejidad para calcular un presupuesto según tu idea.
- **Niveles de detalle:** bajo, intermedio y alto, con ejemplos visuales para distinguirlos.
- **Medidas guiadas:** el tamaño permitido depende de la complejidad del diseño, para contemplar el espacio que necesitan sus detalles.
- **Opciones de personalización:** blanco y negro o color, zona del cuerpo, día del turno y anticipación.
- **Desglose del presupuesto:** consultá el precio base, los adicionales aplicados y el total estimado.
- **Validaciones:** el cotizador comprueba los datos ingresados y muestra mensajes cuando una medida no es válida o no corresponde al nivel de detalle elegido.

Las cotizaciones son estimativas. El valor final puede variar luego de revisar el diseño, sus dimensiones y sus características particulares.

## Identidad visual

La identidad de Black Amethyst se construye alrededor de una paleta de negro profundo, ciruela y violeta amatista, acompañada por tonos lila y marfil. La dirección visual combina tipografía editorial, fotografía de tatuajes y detalles geométricos inspirados en la amatista.

## Estructura del proyecto

```text
black-amethyst-tattoo-studio/
├── index.html       # Estructura y contenido de la página
├── styles.css      # Estilos, diseño adaptable y efectos visuales
├── script.js       # Cotizador, validaciones y cálculos
├── README.md       # Información e instrucciones del proyecto
└── assets/          # Logotipo e ilustraciones SVG de respaldo
    ├── amethyst-mark.svg
    ├── floral.svg
    ├── ornamental.svg
    ├── geometric.svg
    ├── animal.svg
    ├── anime.svg
    └── traditional.svg
```

## Tecnologías utilizadas

- **HTML5:** estructura semántica del sitio, secciones, galería y formulario.
- **CSS3:** estilos visuales, paleta de colores, distribución y diseño adaptable a distintos tamaños de pantalla.
- **JavaScript (ES6+):** lógica del cotizador, validaciones, cálculos y actualización dinámica del contenido.
- **SVG:** logotipo e ilustraciones locales utilizadas como recursos gráficos y alternativas para las imágenes externas.

El sitio utiliza JavaScript nativo y no requiere instalar dependencias ni contar con un servidor backend.

## Instrucciones de uso

### Opción 1: abrir directamente

1. Descargá o cloná el repositorio.
2. Mantené juntos `index.html`, `styles.css`, `script.js` y la carpeta `assets`.
3. Abrí `index.html` con un navegador actualizado.
4. Para cargar las fotografías alojadas en plataformas externas, conectate a Internet.

### Opción 2: iniciar un servidor local

Si tenés Python instalado, abrí una terminal dentro de la carpeta del proyecto y ejecutá:

```bash
python -m http.server 5500
```

En Windows también podés utilizar:

```bash
py -m http.server 5500
```

Después, abrí esta dirección en el navegador:

```text
http://localhost:5500
```

También podés abrir la carpeta en Visual Studio Code y utilizar una extensión de servidor local, como Live Server.

## Imágenes y referencias

La galería utiliza imágenes de referencia para ilustrar diferentes estilos de tatuaje. Las fotografías pertenecen a sus respectivos autores y plataformas de publicación. Los siguientes enlaces permiten consultar las obras y sus referencias:

- **Portada / proceso de tatuado:** [Franco Monsalvo en Pexels](https://www.pexels.com/photo/a-tattooist-at-work-20519298/).
- **Floral:** [Sincerely Media en Unsplash](https://unsplash.com/photos/black-and-white-floral-tattoo-AO17FV322ys).
- **Ornamental / mandala:** [Jon James Case en InkPpl](https://inkppl.com/en/user/jonjamescase).
- **Geométrico:** [Sacred Geometry Tattoos](https://tattooinspiredapparel.com/blogs/ideas/sacred-geometry-tattoos).
- **Animal / zorro:** [Christian Eisenhofer - portfolio](https://www.christianeisenhofer.com/).
- **Anime:** [Sukuna Tattoo Ideas en Kreafolk](https://kreafolk.com/blogs/inspirations/sukuna-tattoo), con referencias a los artistas originales en la publicación.
- **Tradicional / daga y rosa:** [Miguel Comin - Icon Tattoo Studio](https://www.icontattoostudio.com/miguel-comin).

Cuando una imagen externa no está disponible, el sitio puede mostrar una ilustración SVG local como alternativa. Las fotografías alojadas en plataformas externas dependen de la conexión a Internet y de la disponibilidad de sus servidores.

## Contribuciones

Las sugerencias y mejoras son bienvenidas. Para proponer un cambio:

1. Realizá un *fork* del repositorio.
2. Creá una rama para tu modificación, por ejemplo:

   ```bash
   git checkout -b mejora-galeria
   ```

3. Guardá los cambios y confirmalos con un mensaje descriptivo:

   ```bash
   git add .
   git commit -m "Mejora la galería de diseños"
   ```

4. Subí la rama a tu repositorio:

   ```bash
   git push origin mejora-galeria
   ```

5. Abrí un *pull request* para proponer la incorporación de los cambios.
