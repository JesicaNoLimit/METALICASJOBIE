# Arquitectura e inventario — METÁLICAS JOBIE V1

## Estructura observada

```text
.
├── index.html
├── nosotros.html
├── servicios.html
├── contacto.html
├── css/
│   ├── style.css
│   ├── gallery.css
│   └── whatsapp.css
├── js/
│   └── script.js
├── imagenes/
│   ├── logo.jpg
│   ├── imagenHero.png
│   ├── quienessomos.png
│   ├── instalaciones.png
│   ├── equipo.png
│   ├── valores.png
│   ├── compromiso.png
│   └── galeria/img1.jpg … img6.jpg
└── README.md
```

El inventario real usa `quienessomos.png` en minúsculas, tal como está escrito en la página. No hay `package.json`, configuración de build, framework, backend, migraciones, esquema de datos ni suite de pruebas.

## Tecnologías y responsabilidades

- HTML5: cuatro páginas autónomas y contenido estático.
- CSS3: reglas compartidas en `css/style.css`; estilos aislados de galería y botón WhatsApp en dos hojas adicionales. Responsive con Flexbox/Grid y media queries.
- JavaScript de navegador: `js/script.js` contiene desplazamiento suave, animación del título, cambios de texto por hover, validación/envío Formspree, menú y scroll-to-top.
- Fancybox UI 5.0: estilos y script servidos por CDN; inicialización inline en `servicios.html`.
- Formspree: endpoint cliente en `js/script.js`; el repositorio no incluye backend propio ni alternativa HTML de envío.
- Google Maps: iframe externo en `contacto.html`.
- WhatsApp: destino `wa.me` incluido inline en cada página; el control no se abrió durante esta auditoría.

## Flujo de páginas

- `index.html`: hero y enlaces de navegación.
- `nosotros.html`: texto corporativo y cinco secciones ancladas.
- `servicios.html`: cuatro tarjetas de servicios y seis imágenes enlazadas al visor Fancybox.
- `contacto.html`: formulario cliente, estado de agradecimiento y mapa embebido.

Las cabeceras, logo y navegación se repiten en cada documento; no hay sistema de componentes. Los estilos se aplican globalmente y el JavaScript global usa comprobaciones de existencia de ID para comportamientos específicos de página.

## Dependencias de ejecución

Un navegador moderno basta para servir los archivos estáticos. No se requiere instalación ni compilación. Un servidor HTTP local facilita reproducir las condiciones. La galería depende de jsDelivr; el mapa depende de Google Maps; el formulario depende de Formspree. Sin conexión externa, esas partes pueden no cargar/funcionar.

## Inventario binario de imágenes

Tamaño obtenido con `Get-ChildItem` el 2026-12-05. Total: **27.202.286 bytes (13 archivos)**. El conteo es tamaño de archivo, no tamaño transferido/comprimido.

| Archivo | Bytes |
|---|---:|
| `imagenes/logo.jpg` | 27.294 |
| `imagenes/imagenHero.png` | 2.177.780 |
| `imagenes/quienessomos.png` | 2.030.749 |
| `imagenes/instalaciones.png` | 1.730.970 |
| `imagenes/equipo.png` | 2.112.687 |
| `imagenes/valores.png` | 1.834.295 |
| `imagenes/compromiso.png` | 1.772.260 |
| `imagenes/galeria/img1.jpg` | 2.424.241 |
| `imagenes/galeria/img2.jpg` | 2.154.186 |
| `imagenes/galeria/img3.jpg` | 3.249.201 |
| `imagenes/galeria/img4.jpg` | 3.030.279 |
| `imagenes/galeria/img5.jpg` | 2.670.998 |
| `imagenes/galeria/img6.jpg` | 1.987.346 |

Las capturas de referencia suman 23.313.735 bytes (12 PNG). Los tamaños y dimensiones exactos por captura están preservados en el árbol `screenshots/`.

## Calidad y riesgos confirmados en inspección estática

- Llave de cierre adicional tras `.hero-section` en `css/style.css`; impacto en cascada comprobable, pendiente de análisis/validación visual más profundo.
- El README describe GitHub Pages pero enlaza al repositorio, no a una URL de sitio; despliegue actual no acreditado por ese archivo.
- Elementos `div` clicables en el menú/WhatsApp sin semántica y teclado equivalentes.
- Formularios sin `action`/`method` y envío dependiente de JavaScript.
- No hay meta descripción; confirmado por Lighthouse en Inicio.
- `favicon.ico` no existe; confirmado por respuesta 404 en el servidor local durante Lighthouse.
- No se hallaron archivos de base de datos ni secretos privados de API en el inventario revisado. El README publica correo personal y perfiles sociales; se deben confirmar como datos intencionales antes de reutilizarlos.

## Posible evolución (sin implementar)

Para un sitio corporativo principalmente informativo, se puede conservar el despliegue estático y mejorar HTML/CSS/JavaScript nativo. Astro sería una alternativa si conviene compartir componentes y generar HTML estático con una estructura de proyecto más mantenible. Un framework con servidor (por ejemplo Next.js) solo se justifica si la V2 incorpora funciones dinámicas o necesidades de backend. Una base de datos no se justifica con las funciones actualmente verificadas.
